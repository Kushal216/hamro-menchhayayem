'use client';

import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { itemsQueryOptions } from '@/lib/queries';
import { MdInbox, MdSearch } from 'react-icons/md';
import ManageDataListItem from './ManageDataListItem';

const ManageData = ({ route, singular }) => {
  const query = useQuery(itemsQueryOptions(route));
  const [search, setSearch] = useState('');
  const responseData = query.data?.data;
  const data = useMemo(
    () => (Array.isArray(responseData) ? responseData : []),
    [responseData]
  );
  const filteredData = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    if (!term) return data;

    return data.filter((item) =>
      [item.title, item.name, item.email, item.position, item.role, item._id]
        .filter(Boolean)
        .join(' ')
        .toLocaleLowerCase()
        .includes(term)
    );
  }, [data, search]);

  if (query.isPending) {
    return (
      <section
        role="status"
        aria-label="Loading items"
        className="space-y-4 rounded-xl border border-border-subtle bg-surface p-5 shadow-sm"
      >
        <span className="sr-only">Loading items</span>
        {[...Array(4)].map((_, index) => (
          <div key={index} className="h-16 animate-pulse rounded-lg bg-sidebar-bg motion-reduce:animate-none" />
        ))}
      </section>
    );
  }

  if (query.isError && !query.data) {
    return (
      <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-6 text-center text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
        <p>Could not load items.</p>
        <button
          type="button"
          onClick={() => query.refetch()}
          className="mt-3 rounded-lg border border-current px-4 py-2 text-sm font-medium transition-colors hover:bg-red-100 dark:hover:bg-red-900/30"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-sm">
      <header className="flex flex-col gap-4 border-b border-border-subtle p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="font-semibold text-text-primary">
            {singular ? `${singular} list` : 'All content'}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {data.length} items
            {search.trim() ? ` · ${filteredData.length} results` : ''}
          </p>
        </div>
        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Search the list</span>
          <MdSearch
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xl text-text-meta"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name or title"
            className="min-h-11 w-full rounded-lg border border-border-subtle bg-app-bg pl-10 pr-3 text-sm text-text-primary placeholder:text-text-meta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          />
        </label>
      </header>

      {data.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <MdInbox aria-hidden="true" className="mx-auto text-4xl text-text-meta" />
          <p className="mt-3 font-medium text-text-primary">No items yet</p>
          <p className="mt-1 text-sm text-text-secondary">
            Use the form above to add your first item.
          </p>
        </div>
      ) : filteredData.length === 0 ? (
        <p className="px-6 py-12 text-center text-sm text-text-secondary">
          No items match your search.
        </p>
      ) : (
        <div className="divide-y divide-border-subtle">
          {filteredData.map((item) => (
            <ManageDataListItem
              key={item._id}
              route={route}
              item={item}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ManageData;
