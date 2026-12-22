'use client';

import { useEffect, useState } from 'react';
import 'simplemde/dist/simplemde.min.css';
import MarkDownEditor from './MarkDownEditor';
import ImageInput from '@/components/ImageInput';
import Input from '../Input';
import AdminSelect from '../AdminSelect';
import toast from 'react-hot-toast';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import createLog from '@/lib/createLog';
import { invalidateItemQueries } from '@/lib/queries';

export default function LiteratureForm({ patch = false, item }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [_id, setId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [videoId, setVideoId] = useState('');
  const [videoStart, setVideoStart] = useState('');
  const [videoEnd, setVideoEnd] = useState('');
  const [category, setCategory] = useState('');
  const [author, setAuthor] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (patch && item) {
      setTitle(item.title);
      setId(item._id);
      setDescription(item.description);
      setCoverImage(item.coverImage);
      setVideoId(item.video?.id ?? '');
      setVideoStart(item.video?.start ?? '');
      setVideoEnd(item.video?.end ?? '');
      setCategory(item.category);
      setAuthor(item.author);
    }
  }, [patch, item]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!coverImage) {
      toast.error('Please upload cover image first');
      return;
    }

    const data = {
      _id,
      title,
      description,
      coverImage: coverImage,
      video: {
        id: videoId,
        start: videoStart,
        end: videoEnd,
      },
      category,
      author,
      likesCount: 0,
    };
    const requestData = { ...data };
    if (patch) delete requestData._id;

    try {
      setUploading(true);

      let res = null;

      if (!patch) {
        res = await fetch('/api/v1/literature', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
      } else {
        res = await fetch(`/api/v1/literature/${item._id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestData),
        });
      }

      setUploading(false);

      if (!res.ok) {
        const { message } = await res.json();
        toast.error(message);
        throw new Error(message);
      }
      const result = await res.json();
      toast.success(`${title} added successfully.`);
      if (result.cleanupWarning) toast.error(result.cleanupWarning);
      if (patch) await createLog('update', 'literature', data._id);
      else await createLog('create', 'literature', data._id);
      await invalidateItemQueries(queryClient, 'literature');
      setId('');
      setTitle('');
      setDescription('');
      setVideoId('');
      setVideoStart('');
      setVideoEnd('');
      setCategory('');
      setAuthor('');
      setCoverImage('');
      setUploading(false);
    } catch (err) {
      toast.error(err.message);
    }
    router.refresh();
  };

  return (
      <form onSubmit={handleSubmit} className="space-y-5 p-4 sm:p-6">
        <div className="grid gap-5 md:grid-cols-2">
        <Input
          required
          label="Title"
          placeholder="Work title"
          value={title}
          setValue={setTitle}
        />
        <Input
          label="Public URL"
          placeholder="e.g. hamro-gaun"
          value={_id}
          setValue={setId}
          disabled={patch}
          required
        />
        <Input
          label="Author"
          placeholder="Author name"
          value={author}
          setValue={setAuthor}
          required
        />
        </div>

        <label className="grid gap-2 text-sm font-medium text-text-primary">
          <span>Content</span>
          <div className="admin-markdown-editor overflow-hidden rounded-lg border border-border-subtle bg-surface">
            <MarkDownEditor description={description} setDescription={setDescription} />
          </div>
        </label>

        <div className="grid gap-2 text-sm font-medium text-text-primary">
          <p>Cover image</p>
          <ImageInput
            label="Cover image"
            value={coverImage}
            setValue={setCoverImage}
            setUploading={setUploading}
          />
        </div>

        <fieldset className="grid gap-4 rounded-xl border border-border-subtle bg-app-bg/50 p-4">
          <legend className="px-1 text-sm font-semibold text-text-primary">
            Video details (optional)
          </legend>
          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              label="Video ID"
              placeholder="YouTube ID"
              value={videoId}
              setValue={setVideoId}
            />
            <Input
              label="Start time"
              placeholder="0:00 (start time)"
              value={videoStart}
              setValue={setVideoStart}
            />
            <Input
              label="End time"
              placeholder="1:00 (end time)"
              value={videoEnd}
              setValue={setVideoEnd}
            />
          </div>
        </fieldset>

        <AdminSelect
          label="Category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">Select a category</option>
          <option value="story">Story</option>
          <option value="poem">Poem</option>
          <option value="article">Article</option>
        </AdminSelect>

        <div className="flex justify-end border-t border-border-subtle pt-5">
          <button
            type="submit"
            disabled={uploading}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? 'Uploading…' : patch ? 'Save changes' : 'Add work'}
          </button>
        </div>
      </form>
  );
}
