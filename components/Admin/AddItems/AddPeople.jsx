'use client';

import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Input from '../Input';
import AdminSelect from '../AdminSelect';
import ImageInput from '@/components/ImageInput';
import { useRouter } from 'next/navigation';
import createLog from '@/lib/createLog';
import { invalidateItemQueries } from '@/lib/queries';

export default function PeopleForm({ patch = false, item }) {
  const [name, setName] = useState('');
  const router = useRouter();
  const queryClient = useQueryClient();

  const [photo, setPhoto] = useState('');
  const [_id, setId] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [facebook, setFacebook] = useState('');
  const [instagram, setInstagram] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [email, setEmail] = useState('');
  const [position, setPosition] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (patch && item) {
      setName(item.name);
      setPhoto(item.photo);
      setId(item._id);
      setPhone(item.phone || '');
      setPosition(item.position);
      setWebsite(item.contact?.website || '');
      setFacebook(item.contact?.social?.facebook || '');
      setInstagram(item.contact?.social?.instagram || '');
      setLinkedin(item.contact?.social?.linkedin || '');
      setEmail(item.contact?.email || '');
    }
  }, [patch, item]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      name,
      photo,
      contact: {
        phone,
        website,
        social: {
          facebook,
          instagram,
          linkedin,
        },
        email,
      },
      position,
    };

    try {
      setUploading(true);
      let res = null;

      if (!patch) {
        res = await fetch('/api/v1/people', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
      } else {
        res = await fetch(`/api/v1/people/${item._id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
      }
      setUploading(false);

      if (!res.ok) {
        const { message } = await res.json();
        toast.error(message);
        throw new Error(message);
      }
      const result = await res.json();
      // console.log('Saved successfully:', result);

      toast.success(result.message);
      if (result.cleanupWarning) toast.error(result.cleanupWarning);
      await invalidateItemQueries(queryClient, 'people');
      if (patch) await createLog('update', 'person', item._id);
      else await createLog('create', 'person', result.person?._id);
      setName('');
      setPhoto('');
      setId('');
      setPhone('');
      setWebsite('');
      setFacebook('');
      setInstagram('');
      setLinkedin('');
      setEmail('');
      setPosition('');
      setUploading(false);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
    router.refresh();
  };

  return (
      <form onSubmit={handleSubmit} className="space-y-5 p-4 sm:p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Input
            label="Name"
            placeholder="Representative name"
            value={name}
            setValue={setName}
          />
          <Input
            label="Position"
            placeholder="e.g. Chairperson"
            value={position}
            setValue={setPosition}
          />
        </div>

        <div className="grid gap-2 text-sm font-medium text-text-primary">
          <p>Profile image</p>
          <ImageInput
            label="Profile image"
            value={photo}
            setValue={setPhoto}
            setUploading={setUploading}
          />
        </div>
        <Input
          label="Phone number"
          placeholder="98XXXXXXXX"
          value={phone}
          setValue={setPhone}
        />

        <Input
          label="Website"
          placeholder="https://example.com"
          value={website}
          disabled={patch}
          setValue={setWebsite}
        />

        <fieldset className="grid gap-4 rounded-xl border border-border-subtle bg-app-bg/50 p-4">
          <legend className="px-1 text-sm font-semibold text-text-primary">
            Social media (optional)
          </legend>
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Facebook"
              placeholder="Facebook URL"
              value={facebook}
              disabled={patch}
              setValue={setFacebook}
            />
            <Input
              label="Instagram"
              placeholder="Instagram URL"
              value={instagram}
              disabled={patch}
              setValue={setInstagram}
            />
            <Input
              label="LinkedIn"
              placeholder="LinkedIn URL"
              value={linkedin}
              disabled={patch}
              setValue={setLinkedin}
            />
          </div>
        </fieldset>

        <Input
          type="email"
          label="Email"
          placeholder="user@example.com"
          value={email}
          disabled={patch}
          setValue={setEmail}
        />

        <div className="flex justify-end border-t border-border-subtle pt-5">
          <button
            type="submit"
            disabled={uploading}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? 'Uploading…' : patch ? 'Save changes' : 'Add representative'}
          </button>
        </div>
      </form>
  );
}
