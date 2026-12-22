'use client';

import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import 'simplemde/dist/simplemde.min.css';
import MarkDownEditor from './MarkDownEditor';
import toast from 'react-hot-toast';
import Input from '../Input';
import ImageInput from '@/components/ImageInput';
import { useRouter } from 'next/navigation';
import createLog from '@/lib/createLog';
import { invalidateItemQueries } from '@/lib/queries';

function toDateInputValue(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

export default function NoticeForm({ patch = false, item }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [gallery, setGallery] = useState([]);
  const [sourceUrl, setSourceUrl] = useState('');
  const [publishedAt, setPublishedAt] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (patch && item) {
      setTitle(item.title || '');
      setDescription(item.description || '');
      const itemGallery = Array.isArray(item.gallery) ? item.gallery : [];
      const coverImage = item.coverImage || itemGallery[0] || '';
      setGallery(
        coverImage
          ? [coverImage, ...itemGallery.filter((image) => image !== coverImage)]
          : itemGallery
      );
      setSourceUrl(item.sourceUrl || '');
      setPublishedAt(toDateInputValue(item.publishedAt));
    }
  }, [patch, item]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      title,
      description,
      gallery,
      coverImage: gallery[0] || '',
      sourceUrl,
      publishedAt: publishedAt ? new Date(publishedAt).toISOString() : undefined,
    };

    try {
      setUploading(true);
      const res = await fetch(patch ? `/api/v1/notices/${item._id}` : '/api/v1/notices', {
        method: patch ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      setUploading(false);

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || result.message || 'Could not save notice.');
      }

      toast.success(result.message || 'Notice saved.');
      if (result.cleanupWarning) toast.error(result.cleanupWarning);
      await createLog(patch ? 'update' : 'create', 'notice', patch ? item._id : result.data?._id);
      await invalidateItemQueries(queryClient, 'notices');

      if (!patch) {
        setTitle('');
        setDescription('');
        setGallery([]);
        setSourceUrl('');
        setPublishedAt('');
      }
      router.refresh();
    } catch (error) {
      setUploading(false);
      toast.error(error.message || 'Could not save notice.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-4 sm:p-6">
      <Input
        label="Title"
        placeholder="Notice title"
        value={title}
        setValue={setTitle}
        required
      />

      <label className="grid gap-2 text-sm font-medium text-text-primary">
        <span>Description</span>
        <div className="admin-markdown-editor overflow-hidden rounded-lg border border-border-subtle bg-surface">
          <MarkDownEditor description={description} setDescription={setDescription} />
        </div>
      </label>

      <div className="grid content-start gap-2 text-sm font-medium text-text-primary">
        <p>Images</p>
        <ImageInput
          multiple
          label="Notice images"
          value={gallery}
          setValue={setGallery}
          setUploading={setUploading}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Input
          label="Source URL (optional)"
          placeholder="https://www.facebook.com/..."
          value={sourceUrl}
          setValue={setSourceUrl}
        />
        <label className="grid gap-2 text-sm font-medium text-text-primary">
          <span>Published date/time</span>
          <input
            type="datetime-local"
            value={publishedAt}
            onChange={(event) => setPublishedAt(event.target.value)}
            className="min-h-11 w-full rounded-lg border border-border-subtle bg-app-bg px-3 py-2.5 text-sm text-text-primary shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          />
        </label>
      </div>

      <div className="flex justify-end border-t border-border-subtle pt-5">
        <button
          type="submit"
          disabled={uploading}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading ? 'Uploading…' : patch ? 'Save changes' : 'Add notice'}
        </button>
      </div>
    </form>
  );
}
