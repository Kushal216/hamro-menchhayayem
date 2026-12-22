'use client';

import { useQuery } from '@tanstack/react-query';
import { itemsQueryOptions } from '@/lib/queries';
import ManageDataListItem from './ManageDataListItem';

const ManageData = ({ route }) => {
  const query = useQuery(itemsQueryOptions(route));
  const data = query.data?.data;

  if (query.isPending) {
    return (
      <div
        role="status"
        aria-label="सूची लोड हुँदैछ"
        className="mt-8 space-y-4 rounded-lg bg-surface p-6 shadow-lg"
      >
        <span className="sr-only">सूची लोड हुँदैछ</span>
        {[...Array(3)].map((_, index) => (
          <div
            key={index}
            className="h-14 animate-pulse rounded-lg bg-sidebar-bg motion-reduce:animate-none"
          />
        ))}
      </div>
    );
  }

  if (query.isError && !query.data) {
    return (
      <div role="alert" className="mt-8 rounded-lg bg-surface p-6 text-center shadow-lg">
        <p>Failed to load {route}.</p>
        <button
          type="button"
          onClick={() => query.refetch()}
          className="mt-3 underline underline-offset-4"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="mt-8 rounded-lg bg-surface p-2 px-4 shadow-lg">
      {(data || []).map((item) => (
        <ManageDataListItem key={item._id} route={route} item={item} />
      ))}
    </div>
  );
};

export default ManageData;
