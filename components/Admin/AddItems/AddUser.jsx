'use client';

import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Input from '../Input';
import createLog from '@/lib/createLog';
import AdminSelect from '../AdminSelect';
import { invalidateItemQueries } from '@/lib/queries';

export default function UserForm({ patch = false, item }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('contributor');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [uploading, setUploading] = useState(false);
  const queryClient = useQueryClient();
  const router = useRouter();

  useEffect(() => {
    if (patch && item) {
      setName(item.name || '');
      setRole(item.role || 'contributor');
      setEmail(item.email || '');
    }
  }, [patch, item]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { name, role, email };
    if (password) data.password = password;

    try {
      setUploading(true);

      const res = await fetch(
        patch ? `/api/v1/users/${item._id}` : '/api/v1/users',
        {
          method: patch ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        }
      );

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.message || 'Could not save the user.');
      }

      toast.success(result.message || 'User saved.');
      await invalidateItemQueries(queryClient, 'users');
      await createLog(
        patch ? 'update' : 'create',
        'user',
        item?._id || result.user?._id
      );

      if (!patch) {
        setName('');
        setRole('contributor');
        setEmail('');
      }
      setPassword('');
      router.refresh();
    } catch (error) {
      toast.error(error.message || 'There was a problem saving the user.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-4 sm:p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <Input
          required
          label="Name"
          placeholder="Full name"
          value={name}
          setValue={setName}
        />
        <Input
          required
          type="email"
          label="Email address"
          placeholder="name@example.com"
          value={email}
          setValue={setEmail}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <AdminSelect
          label="Role"
          value={role}
          onChange={(event) => setRole(event.target.value)}
          disabled={patch}
        >
          <option value="contributor">Contributor</option>
          <option value="admin">Administrator</option>
        </AdminSelect>
        <Input
          type="password"
          label={patch ? 'New password (optional)' : 'Password'}
          placeholder={patch ? 'Leave blank to keep current password' : 'Enter a secure password'}
          value={password}
          setValue={setPassword}
          required={!patch}
        />
      </div>

      <p className="rounded-lg bg-app-bg px-4 py-3 text-sm leading-6 text-text-secondary">
        {patch
          ? 'Leave the password blank to keep the current password.'
          : 'Share this password securely with the user after creating the account.'}
      </p>

      <div className="flex justify-end border-t border-border-subtle pt-5">
        <button
          type="submit"
          disabled={uploading}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading
            ? 'Saving…'
            : patch
              ? 'Save changes'
              : 'Add user'}
        </button>
      </div>
    </form>
  );
}
