'use client';
import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import 'simplemde/dist/simplemde.min.css';
import MarkDownEditor from './MarkDownEditor';
import toast from 'react-hot-toast';
import Input from '../Input';
import AdminSelect from '../AdminSelect';
import ImageInput from '@/components/ImageInput';
import { useRouter } from 'next/navigation';
import createLog from '@/lib/createLog';
import { invalidateItemQueries } from '@/lib/queries';

export default function PlaceForm({ patch = false, item }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [_id, setId] = useState('');
  const [gallery, setGallery] = useState([]);
  const [coverImage, setCoverImage] = useState('');
  const [location, setLocation] = useState('');
  const [videoId, setVideoId] = useState('');
  const [videoStart, setVideoStart] = useState('');
  const [videoEnd, setVideoEnd] = useState('');
  const [region, setRegion] = useState('menchhayayem');
  const [category, setCategory] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (patch && item) {
      setTitle(item.title);
      setId(item._id);
      setDescription(item.description);
      setCoverImage(item.coverImage);
      setGallery(item.gallery);
      setVideoId(item.video?.id ?? '');
      setVideoStart(item.video?.start ?? '');
      setVideoEnd(item.video?.end ?? '');
      setLocation(item.location);
      setRegion(item.region);
      setCategory(item.category);
    }
  }, [patch, item]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      _id,
      title,
      description,
      gallery,
      coverImage,
      location,
      video: {
        id: videoId,
        start: videoStart,
        end: videoEnd,
      },
      category,
      region,
      likesCount: 0,
    };
    const requestData = { ...data };
    if (patch) delete requestData._id;

    try {
      setUploading(true);
      let res = null;

      if (!patch) {
        res = await fetch('/api/v1/places', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
      } else {
        res = await fetch(`/api/v1/places/${item._id}`, {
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
      console.log('Saved successfully:', result);
      toast.success(result.message);
      if (result.cleanupWarning) toast.error(result.cleanupWarning);
      if (patch) await createLog('update', 'place', data._id);
      else await createLog('create', 'place', data._id);
      await invalidateItemQueries(queryClient, 'places');

      setTitle('');
      setDescription('');
      setId('');
      setGallery([]);
      setCoverImage('');
      setLocation('');
      setVideoId('');
      setVideoStart('');
      setVideoEnd('');
      setRegion('menchhayayem');
      setCategory('');
      setUploading(false);
    } catch (err) {
      console.error(err);
      toast.error(err);
    }
    router.refresh();
  };

  return (
      <form onSubmit={handleSubmit} className="space-y-5 p-4 sm:p-6">
        <div className="grid gap-5 md:grid-cols-2">
        <Input
          label="Title"
          placeholder="Site name"
          value={title}
          setValue={setTitle}
        />
        <Input
          label="Public URL"
          placeholder="e.g. menchhayayem-danda"
          value={_id}
          disabled={patch}
          setValue={setId}
          required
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

        <Input
          label="Map location URL"
          placeholder="https://maps.app.goo.gl/..."
          value={location}
          setValue={setLocation}
        />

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

        <div className="grid gap-5 sm:grid-cols-2">
          <AdminSelect
            label="Region"
            value={region}
            onChange={(event) => setRegion(event.target.value)}
          >
            <option value="menchhayayem">Menchhayayem</option>
            <option value="morahang">Morahang</option>
            <option value="shreejung">Shreejung</option>
            <option value="paunthak">Paunthak</option>
          </AdminSelect>
          <AdminSelect
            label="Category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">Select a category</option>
            <option value="place">General site</option>
            <option value="temple">Temple</option>
            <option value="river">River</option>
            <option value="lake">Lake</option>
            <option value="park">Park</option>
            <option value="heritage">Heritage site</option>
          </AdminSelect>
        </div>

        <div className="flex justify-end border-t border-border-subtle pt-5">
          <button
            type="submit"
            disabled={uploading}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? 'Uploading…' : patch ? 'Save changes' : 'Add site'}
          </button>
        </div>
      </form>
  );
}
