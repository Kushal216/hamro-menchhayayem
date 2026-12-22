"use client"
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { MdDeleteOutline } from 'react-icons/md';
import handleDelete from '@/lib/handleDelete';
import { invalidateItemQueries } from '@/lib/queries';

const DeleteButton = ({route, id}) => {
  const queryClient = useQueryClient();
  const [deleting, setDeleting] = useState(false);

  const onDelete = async () => {
    if (deleting) return;

    setDeleting(true);
    try {
      const deleted = await handleDelete(route, id);
      if (deleted) {
        await invalidateItemQueries(queryClient, route);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <button
      type="button"
      disabled={deleting}
      onClick={onDelete}
      aria-label={`Delete this item: ${id}`}
      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/30"
    >
      <MdDeleteOutline aria-hidden="true" className="text-lg" />
      <span>{deleting ? 'Deleting…' : 'Delete'}</span>
    </button>
  );
}

export default DeleteButton
