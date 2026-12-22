'use client';

import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Input from '../Input';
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
      setPhone(item.phone);
      setPosition(item.position);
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
      await invalidateItemQueries(queryClient, 'people');
      if (patch) createLog('update','person', data._id);
      else createLog('create','person', data._id);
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
    <>
      <div className="text-3xl font-bold text-blue-600 justify-center flex">
        ADD People
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 p-4">
        <Input
          label={'Name'}
          placeholder="John Doe"
          value={name}
          setValue={setName}
        />
        <label>
          Profile Picture:
          <ImageInput
            value={photo}
            setValue={setPhoto}
            setUploading={setUploading}
          />
        </label>
        <Input
          label={'Phone'}
          placeholder="98XXXXXXXX"
          value={phone}
          setValue={setPhone}
        />

        <Input
          label={'Website'}
          placeholder="https://example.com"
          disabled={patch}
          setValue={setWebsite}
        />

        <div>
          <label>Social Links:</label>
          <div className="space-y-2">
            <Input
              placeholder="Facebook URL"
              value={facebook}
              disabled={patch}
              setValue={setFacebook}
            />
            <Input
              placeholder="Instagram URL"
              value={instagram}
              disabled={patch}
              setValue={setInstagram}
            />
            <Input
              placeholder="LinkedIn URL"
              value={linkedin}
              disabled={patch}
              setValue={setLinkedin}
            />
          </div>
        </div>

        <Input
          type="email"
          label={'Email'}
          placeholder="user@example.com"
          value={email}
          disabled={patch}
          setValue={setEmail}
        />

        <Input
          label={'Position'}
          placeholder="e.g. Ward Chairperson"
          value={position}
          setValue={setPosition}
        />

        <button
          type="submit"
          disabled={uploading}
          className="cursor-pointer font-bold bg-blue-600 mt-4 text-white px-5 py-2 rounded-xl"
        >
          {uploading ? 'Uploading...' : `${patch ? 'Update' : 'Add'} Item`}
        </button>
      </form>
    </>
  );
}
