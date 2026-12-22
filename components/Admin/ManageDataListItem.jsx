'use client';

import { useState } from 'react';
import {
  MdCelebration,
  MdEdit,
  MdGroups,
  MdMenuBook,
  MdNotifications,
  MdPersonOutline,
  MdPlace,
  MdSchool,
} from 'react-icons/md';
import DeleteButton from './DeleteButton';
import ToggleForm from './ToggleForm';

const ManageDataListItem = ({ route, item }) => {
  const [update, setUpdate] = useState(false);
  const title =
    route === 'users' || route === 'people'
      ? item.name || item.email || item._id
      : item.title || item.name || item._id;
  const details =
    route === 'users'
      ? item.email
      : route === 'people'
        ? item.position
        : route === 'notices'
          ? item.publishedAt
            ? new Date(item.publishedAt).toLocaleDateString('ne-NP')
            : item.sourceUrl
          : item.author || item.category;
  const Icon =
    route === 'places'
      ? MdPlace
      : route === 'cultures'
        ? MdCelebration
        : route === 'schools'
          ? MdSchool
          : route === 'literature'
            ? MdMenuBook
            : route === 'notices'
              ? MdNotifications
            : route === 'people'
              ? MdGroups
              : MdPersonOutline;

  return (
    <article className="p-4 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-teal-tint text-brand-accent">
          <Icon aria-hidden="true" className="text-2xl" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-text-primary">{title}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-meta">
            {details && <span>{details}</span>}
            {route === 'users' && item.role && (
              <span className="rounded-full bg-brand-teal-tint px-2 py-0.5 font-medium text-brand-accent">
                {item.role}
              </span>
            )}
            {item._id && <span className="truncate">ID: {item._id}</span>}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-expanded={update}
            aria-controls={`edit-${route}-${item._id}`}
            onClick={() => setUpdate((previous) => !previous)}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border-subtle px-3 text-sm font-medium text-text-secondary transition-colors hover:bg-sidebar-bg hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
          >
            <MdEdit aria-hidden="true" />
            <span>{update ? 'Close' : 'Edit'}</span>
          </button>
          <DeleteButton route={route} id={item._id} />
        </div>
      </div>

      {update && (
        <div id={`edit-${route}-${item._id}`} className="mt-4">
          <ToggleForm
            route={route}
            update
            item={item}
            onClose={() => setUpdate(false)}
          />
        </div>
      )}
    </article>
  );
}

export default ManageDataListItem
