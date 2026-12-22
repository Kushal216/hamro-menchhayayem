"use client"
import { useQueryClient } from '@tanstack/react-query';
import handleDelete from '@/lib/handleDelete';
import { invalidateItemQueries } from '@/lib/queries';
import React from 'react'

const DeleteButton = ({route, id}) => {
  const queryClient = useQueryClient();

  const onDelete = async () => {
    try {
      const deleted = await handleDelete(route, id);
      if (deleted) {
        await invalidateItemQueries(queryClient, route);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <button
      onClick={onDelete}
      className="w-20 cursor-pointer px-3 py-1.5 text-sm bg-red-500 text-white rounded-xl ml-3"
    >
      Delete
    </button>
  );
}

export default DeleteButton
