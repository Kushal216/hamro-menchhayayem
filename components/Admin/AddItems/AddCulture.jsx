'use client';
import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import 'simplemde/dist/simplemde.min.css';
import MarkDownEditor from './MarkDownEditor';
import ImageInput from '@/components/ImageInput';
import Input from '../Input';
import AdminSelect from '../AdminSelect';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import createLog from '@/lib/createLog';
import { invalidateItemQueries } from '@/lib/queries';

export default function CultureForm({ patch = false, item }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [_id, setId] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [gallery, setGallery] = useState([]);
  const [caste, setCaste] = useState('all');
  const [uploading, setUploading] = useState(false);
  const [videoId, setVideoId] = useState('');
  const [videoStart, setVideoStart] = useState('');
  const [videoEnd, setVideoEnd] = useState('');

  useEffect(() => {
    if (patch && item) {
      setTitle(item.title);
      setId(item._id);
      setDescription(item.description);
      setCoverImage(item.coverImage);
      setGallery(item.gallery);
      setCaste(item.caste);
      setVideoId(item.video?.id ?? '');
      setVideoStart(item.video?.start ?? '');
      setVideoEnd(item.video?.end ?? '');
    }
  }, [patch, item]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      _id,
      title,
      description,
      coverImage,
      gallery,
      video: {
        id: videoId,
        start: videoStart,
        end: videoEnd,
      },
      caste,
      likesCount: 0,
    };
    const requestData = { ...data };
    if (patch) delete requestData._id;

    try {
      setUploading(true);
      let res = null;

      if (!patch) {
        res = await fetch('/api/v1/cultures', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
      } else {
        res = await fetch(`/api/v1/cultures/${item._id}`, {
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
      if (patch) await createLog('update', 'culture', data._id);
      else await createLog('create', 'culture', data._id);
      // reset form
      setTitle('');
      setId('');
      setDescription('');
      setCoverImage('');
      setGallery([]);
      setCaste('all');
      setUploading(false);
      setVideoId('');
      setVideoStart('');
      setVideoEnd('');

      toast.success(`${title} added successfully`);
      if (result.cleanupWarning) toast.error(result.cleanupWarning);
      await invalidateItemQueries(queryClient, 'cultures');
    } catch (err) {
      toast.error(err.message);
    }
    router.refresh();
  };

  return (
      <form onSubmit={handleSubmit} className="space-y-5 p-4 sm:p-6">
        <div className="grid gap-5 md:grid-cols-2">
        <Input
          label="Title"
          placeholder="Culture item name"
          value={title}
          setValue={setTitle}
          required
        />
        <Input
          label="Public URL"
          placeholder="e.g. sakela"
          value={_id}
          setValue={setId}
          required
          disabled={patch}
        />
        </div>

        <label className="grid gap-2 text-sm font-medium text-text-primary">
          <span>Description</span>
          <div className="admin-markdown-editor overflow-hidden rounded-lg border border-border-subtle bg-surface">
            <MarkDownEditor description={description} setDescription={setDescription} />
          </div>
        </label>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="grid content-start gap-2 text-sm font-medium text-text-primary">
            <p>Cover image</p>
            <ImageInput
              label="Cover image"
              value={coverImage}
              setValue={setCoverImage}
              setUploading={setUploading}
              required
            />
          </div>
          <div className="grid content-start gap-2 text-sm font-medium text-text-primary">
            <p>Gallery images</p>
            <ImageInput
              multiple
              label="Gallery images"
              value={gallery}
              setValue={setGallery}
              setUploading={setUploading}
            />
          </div>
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
          label="Community"
          value={caste}
          onChange={(event) => setCaste(event.target.value)}
        >
          <option value="all">All</option>
          <option value="brahmin">Brahmin</option>
          <option value="chhetri">Chhetri</option>
          <option value="kirant">Kirant</option>
          <option value="tamang">Tamang</option>
        </AdminSelect>

        <div className="flex justify-end border-t border-border-subtle pt-5">
          <button
            type="submit"
            disabled={uploading}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? 'Uploading…' : patch ? 'Save changes' : 'Add culture'}
          </button>
        </div>
      </form>
  );
}
