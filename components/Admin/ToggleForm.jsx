'use client';
import { useState } from 'react';
import CultureForm from './AddItems/AddCulture';
import LiteratureForm from './AddItems/AddLiterature';
import UserForm from './AddItems/AddUser';
import SchoolForm from './AddItems/AddSchool';
import PlaceForm from './AddItems/AddPlace';
import PeopleForm from './AddItems/AddPeople';
import NoticeForm from './AddItems/AddNotice';

const forms = {
  cultures: CultureForm,
  literature: LiteratureForm,
  places: PlaceForm,
  schools: SchoolForm,
  people: PeopleForm,
  notices: NoticeForm,
  users: UserForm,
};

export default function ToggleForm({
  title,
  route,
  update = false,
  item = null,
  onClose,
}) {
  const [showAdd, setShowAdd] = useState(false);
  const Form = forms[route];

  if (!Form) {
    return (
      <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800">
        No form is available for this content type.
      </p>
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-sm">
      {update || showAdd ? (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-4 py-4 sm:px-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-accent">
                {update ? 'EDIT ITEM' : 'NEW ITEM'}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-text-primary">
                {update ? 'Edit item details' : title}
              </h2>
            </div>
            <button
              type="button"
              onClick={update ? onClose : () => setShowAdd(false)}
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border-subtle px-3 text-sm font-medium text-text-secondary transition-colors hover:bg-sidebar-bg hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
            >
              Close
            </button>
          </div>
          <div className="p-2 sm:p-4">
            <Form patch={update} item={item} />
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="group flex min-h-16 w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-brand-teal-tint/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent sm:px-6"
        >
          <span>
            <span className="block font-semibold text-text-primary">{title}</span>
            <span className="mt-1 block text-sm text-text-secondary">
              Open the form to add a new item
            </span>
          </span>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-teal text-2xl font-light text-white transition-colors group-hover:bg-brand-teal-hover">
            +
          </span>
        </button>
      )}
    </section>
  );
}
