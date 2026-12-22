'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import ImageInput, {
  requestCloudinaryImageCleanup,
} from '@/components/ImageInput';
import Input from '@/components/Admin/Input';
import MarkDownEditor from '@/components/Admin/AddItems/MarkDownEditor';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import 'simplemde/dist/simplemde.min.css';
import {
  MdAdd,
  MdArrowDownward,
  MdArrowUpward,
  MdClose,
  MdDeleteOutline,
  MdEdit,
  MdExpandMore,
  MdImage,
  MdSave,
} from 'react-icons/md';

function TextareaField({
  label,
  value,
  onChange,
  rows = 5,
  required = false,
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-text-primary">
      <span>{label}</span>
      <textarea
        value={value || ''}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        required={required}
        className="w-full rounded-lg border border-border-subtle bg-app-bg px-3 py-2.5 text-sm leading-6 text-text-primary shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
      />
    </label>
  );
}

function MarkdownField({ label, value, onChange }) {
  return (
    <div className="grid gap-2 text-sm font-medium text-text-primary">
      <span>{label}</span>
      <div className="admin-markdown-editor overflow-hidden rounded-lg border border-border-subtle bg-surface">
        <MarkDownEditor description={value || ''} setDescription={onChange} />
      </div>
    </div>
  );
}

function SectionCard({
  title,
  children,
  showSaveButton = false,
  saving = false,
  uploading = false,
}) {
  return (
    <section className="space-y-3 rounded-xl border border-border-subtle bg-surface p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3 border-b border-border-subtle pb-3">
        <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
        {showSaveButton && (
          <button
            type="submit"
            disabled={saving || uploading}
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-teal px-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60"
          >
            <MdSave aria-hidden="true" />
            {saving
              ? 'Saving…'
              : uploading
                ? 'Uploading…'
                : 'Save changes'}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function CollapsibleItem({
  title,
  subtitle,
  galleryImage,
  saving = false,
  uploading = false,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
  onRemove,
  children,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogTitleId = useId();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen || galleryImage === undefined) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [galleryImage, isOpen]);

  if (galleryImage !== undefined) {
    return (
      <>
        <div className="relative aspect-square">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Edit ${title}`}
            className="group absolute inset-0 overflow-hidden rounded-lg border border-border-subtle bg-app-bg/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            {galleryImage ? (
              <Image
                src={galleryImage}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center bg-sidebar-bg text-text-meta">
                <MdImage aria-hidden="true" className="text-4xl" />
              </span>
            )}
            <span className="absolute bottom-2 left-2 flex size-8 items-center justify-center rounded-full bg-text-primary/70 text-white shadow-sm">
              <MdEdit aria-hidden="true" className="text-base" />
            </span>
          </button>
          {onMoveUp && onMoveDown && (
            <div className="absolute right-2 top-2 z-10 flex flex-col gap-1">
              <button
                type="button"
                onClick={onMoveUp}
                disabled={!canMoveUp}
                aria-label={`Move ${title} up`}
                className="flex size-8 items-center justify-center rounded-md border border-white/60 bg-text-primary/75 text-white shadow-sm transition-colors hover:bg-brand-teal disabled:cursor-not-allowed disabled:opacity-40"
              >
                <MdArrowUpward aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onMoveDown}
                disabled={!canMoveDown}
                aria-label={`Move ${title} down`}
                className="flex size-8 items-center justify-center rounded-md border border-white/60 bg-text-primary/75 text-white shadow-sm transition-colors hover:bg-brand-teal disabled:cursor-not-allowed disabled:opacity-40"
              >
                <MdArrowDownward aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        {isOpen && (
          <div
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-text-primary/60 p-3 backdrop-blur-sm sm:p-6"
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby={dialogTitleId}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-2xl"
            >
              <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border-subtle px-4 py-4 sm:px-6">
                <div className="min-w-0">
                  <h2
                    id={dialogTitleId}
                    className="truncate text-lg font-semibold text-text-primary"
                  >
                    {title}
                  </h2>
                  {subtitle && (
                    <p className="mt-1 truncate text-sm text-text-secondary">
                      {subtitle}
                    </p>
                  )}
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close editor"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle text-text-secondary transition-colors hover:bg-sidebar-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
                >
                  <MdClose aria-hidden="true" className="text-xl" />
                </button>
              </header>
              <div className="overflow-y-auto p-4 sm:p-6">{children}</div>
              <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border-subtle px-4 py-4 sm:px-6">
                {onRemove && (
                  <button
                    type="button"
                    onClick={onRemove}
                    aria-label={`Delete ${title}`}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/30"
                  >
                    <MdDeleteOutline aria-hidden="true" />
                    Delete
                  </button>
                )}
                <div className="ml-auto flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border-subtle px-4 text-sm font-medium text-text-secondary transition-colors hover:bg-sidebar-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={saving || uploading}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <MdSave aria-hidden="true" />
                    {saving
                      ? 'Saving…'
                      : uploading
                        ? 'Uploading image…'
                        : 'Save changes'}
                  </button>
                </div>
              </footer>
            </section>
          </div>
        )}
      </>
    );
  }

  return (
    <details className="group min-w-0 rounded-lg border border-border-subtle bg-app-bg/40">
      <summary
        aria-label={`Edit ${title}`}
        className={`flex cursor-pointer list-none items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent ${
          galleryImage !== undefined ? 'relative aspect-square overflow-hidden' : 'min-h-14 px-3 py-2.5 sm:px-4'
        }`}
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-text-primary">
            {title}
          </span>
          {subtitle && (
            <span className="mt-0.5 block truncate text-xs text-text-meta">
              {subtitle}
            </span>
          )}
        </span>
        <MdExpandMore
          aria-hidden="true"
          className="shrink-0 text-xl text-text-meta transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="space-y-5 border-t border-border-subtle p-3 sm:p-4">
        {children}
      </div>
    </details>
  );
}

function preview(value) {
  const text = typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
  if (!text) return 'No content';
  return text.length > 90 ? `${text.slice(0, 87)}…` : text;
}

function AddButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border-subtle px-3 text-sm font-medium text-brand-accent transition-colors hover:bg-brand-teal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
    >
      <MdAdd aria-hidden="true" className="text-lg" />
      {children}
    </button>
  );
}

function collectStringValues(value, values = []) {
  if (typeof value === 'string') {
    values.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((entry) => collectStringValues(entry, values));
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach((entry) => collectStringValues(entry, values));
  }
  return values;
}

export default function SiteContentEditor({ contentKey, initialContent }) {
  const [content, setContent] = useState(initialContent);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  const updateField = (field, value) => {
    setContent((current) => ({ ...current, [field]: value }));
  };

  const updateArrayItem = (field, index, itemField, value) => {
    setContent((current) => ({
      ...current,
      [field]: current[field].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [itemField]: value } : item
      ),
    }));
  };

  const removeArrayItem = (field, index) => {
    const remainingItems = content[field].filter(
      (_, itemIndex) => itemIndex !== index
    );
    const nextContent = { ...content, [field]: remainingItems };
    const retainedValues = new Set(collectStringValues(nextContent));
    const removedValues = [
      ...new Set(collectStringValues(content[field][index])),
    ].filter(
      (value) =>
        value.startsWith('https://res.cloudinary.com/') &&
        !retainedValues.has(value)
    );

    Promise.allSettled(
      removedValues.map((value) => requestCloudinaryImageCleanup(value))
    ).then((results) => {
      if (results.some((result) => result.status === 'rejected')) {
        toast.error('Some removed images could not be cleaned up.');
      }
    });

    setContent((current) => ({
      ...current,
      [field]: current[field]
        .filter((_, itemIndex) => itemIndex !== index)
        .map((item, itemIndex) =>
          field === 'heroSlides' ? { ...item, order: itemIndex } : item
        ),
    }));
  };

  const moveArrayItem = (field, index, direction) => {
    setContent((current) => {
      const nextIndex = index + direction;
      if (nextIndex < 0 || nextIndex >= current[field].length) return current;

      const items = [...current[field]];
      [items[index], items[nextIndex]] = [items[nextIndex], items[index]];
      if (field === 'heroSlides') {
        return {
          ...current,
          [field]: items.map((item, itemIndex) => ({
            ...item,
            order: itemIndex,
          })),
        };
      }
      return { ...current, [field]: items };
    });
  };

  const updateContactEntry = (groupIndex, entryIndex, field, value) => {
    setContent((current) => ({
      ...current,
      groups: current.groups.map((group, currentGroupIndex) =>
        currentGroupIndex === groupIndex
          ? {
              ...group,
              entries: group.entries.map((entry, currentEntryIndex) =>
                currentEntryIndex === entryIndex
                  ? { ...entry, [field]: value }
                  : entry
              ),
            }
          : group
      ),
    }));
  };

  const updateContactGroup = (groupIndex, field, value) => {
    setContent((current) => ({
      ...current,
      groups: current.groups.map((group, index) =>
        index === groupIndex ? { ...group, [field]: value } : group
      ),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      const response = await fetch(`/api/v1/site-content/${contentKey}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Could not save site content.');
      }

      setContent(result.data);
      toast.success('Site content saved.');
      if (result.cleanupWarning) toast.error(result.cleanupWarning);
      router.refresh();
    } catch (error) {
      toast.error(error.message || 'Could not save site content.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {contentKey === 'home' && (
        <>
          <SectionCard
            title="Hero slides"
            showSaveButton
            saving={saving}
            uploading={uploading}
          >
            <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {content.heroSlides.map((slide, index) => (
              <CollapsibleItem
                key={`${slide.src}-${index}`}
                title={`Slide ${index + 1} · ${slide.title || 'Untitled slide'}`}
                subtitle={preview(slide.link || slide.src)}
                galleryImage={slide.src}
                saving={saving}
                uploading={uploading}
                onMoveUp={() => moveArrayItem('heroSlides', index, -1)}
                onMoveDown={() => moveArrayItem('heroSlides', index, 1)}
                canMoveUp={index > 0}
                canMoveDown={index < content.heroSlides.length - 1}
                onRemove={() => removeArrayItem('heroSlides', index)}
              >
                <ImageInput
                  label="Upload slide image"
                  value={slide.src}
                  setValue={(value) =>
                    updateArrayItem('heroSlides', index, 'src', value)
                  }
                  setUploading={setUploading}
                  required
                />
                <div className="grid gap-5 md:grid-cols-2">
                  <Input
                    label="Title"
                    value={slide.title}
                    setValue={(value) =>
                      updateArrayItem('heroSlides', index, 'title', value)
                    }
                    required
                  />
                  <Input
                    label="Link (optional)"
                    placeholder="/places/example or https://example.com"
                    value={slide.link || ''}
                    setValue={(value) =>
                      updateArrayItem('heroSlides', index, 'link', value || null)
                    }
                  />
                </div>
                <TextareaField
                  label="Description"
                  value={slide.description}
                  onChange={(value) =>
                    updateArrayItem('heroSlides', index, 'description', value)
                  }
                  rows={3}
                  required
                />
              </CollapsibleItem>
              ))}
            </div>
            <AddButton
              onClick={() =>
                updateField('heroSlides', [
                  ...content.heroSlides,
                  {
                    src: '',
                    title: '',
                    description: '',
                    order: content.heroSlides.length,
                    link: null,
                  },
                ])
              }
            >
              Add hero slide
            </AddButton>
          </SectionCard>

          <SectionCard
            title="Homepage feature cards"
            showSaveButton
            saving={saving}
            uploading={uploading}
          >
            <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {content.features.map((feature, index) => (
              <CollapsibleItem
                key={`${feature.href}-${index}`}
                title={`Feature ${index + 1} · ${feature.title || 'Untitled feature'}`}
                subtitle={preview(feature.href)}
                galleryImage={feature.image}
                saving={saving}
                uploading={uploading}
                onRemove={() => removeArrayItem('features', index)}
              >
                <div className="grid gap-5 md:grid-cols-2">
                  <Input
                    label="Title"
                    value={feature.title}
                    setValue={(value) =>
                      updateArrayItem('features', index, 'title', value)
                    }
                    required
                  />
                  <Input
                    label="Destination path"
                    placeholder="/places"
                    value={feature.href}
                    setValue={(value) =>
                      updateArrayItem('features', index, 'href', value)
                    }
                    required
                  />
                </div>
                <TextareaField
                  label="Description"
                  value={feature.description}
                  onChange={(value) =>
                    updateArrayItem('features', index, 'description', value)
                  }
                  rows={3}
                  required
                />
                <label className="grid gap-2 text-sm font-medium text-text-primary">
                  <span>Icon</span>
                  <select
                    value={feature.icon}
                    onChange={(event) =>
                      updateArrayItem(
                        'features',
                        index,
                        'icon',
                        event.target.value
                      )
                    }
                    className="min-h-11 w-full rounded-lg border border-border-subtle bg-app-bg px-3 py-2.5 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <option value="culture">Culture</option>
                    <option value="place">Place</option>
                    <option value="article">Article</option>
                  </select>
                </label>
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-text-primary">
                      Background image
                    </p>
                    <ImageInput
                      label="Upload feature background"
                      value={feature.image}
                      setValue={(value) =>
                        updateArrayItem('features', index, 'image', value)
                      }
                      setUploading={setUploading}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-text-primary">
                      Icon image (optional)
                    </p>
                    <ImageInput
                      label="Feature icon image"
                      value={feature.iconImage || ''}
                      setValue={(value) =>
                        updateArrayItem(
                          'features',
                          index,
                          'iconImage',
                          value || null
                        )
                      }
                      setUploading={setUploading}
                    />
                  </div>
                </div>
              </CollapsibleItem>
              ))}
            </div>
            <AddButton
              onClick={() =>
                updateField('features', [
                  ...content.features,
                  {
                    title: '',
                    description: '',
                    href: '/places',
                    icon: 'place',
                    image: '',
                    iconImage: null,
                  },
                ])
              }
            >
              Add feature card
            </AddButton>
          </SectionCard>
        </>
      )}

      {contentKey === 'about' && (
        <>
          <SectionCard title="About page content">
            <CollapsibleItem
              title="Page subtitle"
              subtitle={preview(content.subtitle)}
            >
              <Input
                label="Page subtitle"
                value={content.subtitle}
                setValue={(value) => updateField('subtitle', value)}
                required
              />
            </CollapsibleItem>
            <CollapsibleItem
              title="Introduction"
              subtitle={preview(content.introduction)}
            >
              <MarkdownField
                label="Introduction (Markdown supported)"
                value={content.introduction}
                onChange={(value) => updateField('introduction', value)}
              />
            </CollapsibleItem>
          </SectionCard>

          <SectionCard title="Creator profiles">
            <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {content.creators.map((creator, index) => (
              <CollapsibleItem
                key={`${creator.email || creator.name}-${index}`}
                title={creator.name || `Creator ${index + 1}`}
                subtitle={preview(
                  [creator.position, creator.email].filter(Boolean).join(' · ')
                )}
                galleryImage={creator.image}
                saving={saving}
                uploading={uploading}
                onRemove={() => removeArrayItem('creators', index)}
              >
                <ImageInput
                  label="Upload profile image"
                  value={creator.image}
                  setValue={(value) =>
                    updateArrayItem('creators', index, 'image', value)
                  }
                  setUploading={setUploading}
                  required
                />
                <div className="grid gap-5 md:grid-cols-2">
                  {[
                    ['name', 'Name'],
                    ['position', 'Position'],
                    ['website', 'Website'],
                    ['phone', 'Phone'],
                    ['email', 'Email'],
                    ['linkedin', 'LinkedIn'],
                    ['instagram', 'Instagram'],
                  ].map(([field, label]) => (
                    <Input
                      key={field}
                      label={label}
                      type={field === 'email' ? 'email' : 'text'}
                      value={creator[field]}
                      setValue={(value) =>
                        updateArrayItem('creators', index, field, value)
                      }
                      required={field === 'name' || field === 'position'}
                    />
                  ))}
                </div>
              </CollapsibleItem>
              ))}
            </div>
            <AddButton
              onClick={() =>
                updateField('creators', [
                  ...content.creators,
                  {
                    image: '',
                    name: '',
                    position: '',
                    website: '',
                    phone: '',
                    email: '',
                    linkedin: '',
                    instagram: '',
                  },
                ])
              }
            >
              Add creator
            </AddButton>
          </SectionCard>
        </>
      )}

      {contentKey === 'municipality' && (
        <SectionCard title="Municipality page content">
          <CollapsibleItem
            title="Page description"
            subtitle={preview(content.pageDescription)}
          >
            <Input
              label="Page description"
              value={content.pageDescription}
              setValue={(value) => updateField('pageDescription', value)}
              required
            />
          </CollapsibleItem>
          <CollapsibleItem
            title="Introduction"
            subtitle={preview(content.introduction)}
          >
            <MarkdownField
              label="Introduction (Markdown supported)"
              value={content.introduction}
              onChange={(value) => updateField('introduction', value)}
            />
          </CollapsibleItem>
          <CollapsibleItem
            title="Ward introduction"
            subtitle={preview(content.wardIntroduction)}
          >
            <MarkdownField
              label="Ward introduction (Markdown supported)"
              value={content.wardIntroduction}
              onChange={(value) => updateField('wardIntroduction', value)}
            />
          </CollapsibleItem>
          <CollapsibleItem
            title="Ward details"
            subtitle={preview(content.wardDetails)}
          >
            <MarkdownField
              label="Ward details (Markdown supported)"
              value={content.wardDetails}
              onChange={(value) => updateField('wardDetails', value)}
            />
          </CollapsibleItem>
          <CollapsibleItem
            title="Municipality summary"
            subtitle={preview(content.municipalitySummary)}
          >
            <MarkdownField
              label="Municipality summary (Markdown supported)"
              value={content.municipalitySummary}
              onChange={(value) => updateField('municipalitySummary', value)}
            />
          </CollapsibleItem>
        </SectionCard>
      )}

      {contentKey === 'contacts' && (
        <SectionCard title="Contact groups">
          {content.groups.map((group, groupIndex) => (
            <CollapsibleItem
              key={`${group.title}-${groupIndex}`}
              title={group.title || `Group ${groupIndex + 1}`}
              subtitle={`${group.entries.length} contacts`}
            >
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                <Input
                  label="Group title"
                  value={group.title}
                  setValue={(value) =>
                    updateContactGroup(groupIndex, 'title', value)
                  }
                  required
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('groups', groupIndex)}
                  aria-label="Remove contact group"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/30"
                >
                  <MdDeleteOutline aria-hidden="true" />
                  Remove group
                </button>
              </div>
              <div className="space-y-4">
                {group.entries.map((entry, entryIndex) => (
                  <CollapsibleItem
                    key={`${entry.institute}-${entryIndex}`}
                    title={entry.institute || `Contact ${entryIndex + 1}`}
                    subtitle={preview(
                      [entry.contactPerson, entry.contactNo]
                        .filter(Boolean)
                        .join(' · ')
                    )}
                  >
                    <div className="grid gap-3 md:grid-cols-[1.2fr_1.2fr_1fr_auto] md:items-end">
                      <Input
                        label="Institution or role"
                        value={entry.institute}
                        setValue={(value) =>
                          updateContactEntry(
                            groupIndex,
                            entryIndex,
                            'institute',
                            value
                          )
                        }
                        required
                      />
                      <Input
                        label="Contact person"
                        value={entry.contactPerson}
                        setValue={(value) =>
                          updateContactEntry(
                            groupIndex,
                            entryIndex,
                            'contactPerson',
                            value
                          )
                        }
                        required
                      />
                      <Input
                        label="Phone number"
                        value={entry.contactNo}
                        setValue={(value) =>
                          updateContactEntry(
                            groupIndex,
                            entryIndex,
                            'contactNo',
                            value
                          )
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateContactGroup(
                            groupIndex,
                            'entries',
                            group.entries.filter(
                              (_, index) => index !== entryIndex
                            )
                          )
                        }
                        aria-label="Remove contact"
                        className="inline-flex size-11 items-center justify-center rounded-lg border border-red-200 text-red-700 transition-colors hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/30"
                      >
                        <MdDeleteOutline aria-hidden="true" />
                      </button>
                    </div>
                  </CollapsibleItem>
                ))}
              </div>
              <AddButton
                onClick={() =>
                  updateContactGroup(groupIndex, 'entries', [
                    ...group.entries,
                    { institute: '', contactPerson: '', contactNo: '' },
                  ])
                }
              >
                Add contact
              </AddButton>
            </CollapsibleItem>
          ))}
          <AddButton
            onClick={() =>
              updateField('groups', [
                ...content.groups,
                { title: '', entries: [] },
              ])
            }
          >
            Add contact group
          </AddButton>
        </SectionCard>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-border-subtle pt-5 sm:flex-row sm:justify-end">
        <p className="mr-auto self-center text-sm text-text-meta">
          Changes appear on the public site after saving.
        </p>
        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60"
        >
          <MdSave aria-hidden="true" />
          {saving ? 'Saving…' : uploading ? 'Uploading image…' : 'Save changes'}
        </button>
      </div>
    </form>
  );
}
