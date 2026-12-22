'use client';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { MdClose, MdImage } from 'react-icons/md';
const MAX_SIZE_MB = 2;

const ImageInput = ({
  value,
  setValue,
  setUploading,
  multiple,
  label = multiple ? 'Gallery images' : 'Image',
  required = false,
}) => {
  async function handleImageUpload(file) {
    if (!file) return;
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      toast.error(`File is too large. Max size is ${MAX_SIZE_MB} MB.`);
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await fetch('/api/v1/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Image upload failed.');
      }

      const { url, message } = await res.json();
      setValue(url);
      toast.success(message || 'Image uploaded successfully.');
    } catch (error) {
      toast.error(error.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  }

  const handleImagesUpload = async (files) => {
    const selectedFiles = Array.from(files || []);
    if (selectedFiles.length === 0) return;

    setUploading(true);
    const urls = [];

    try {
      for (const file of selectedFiles) {
        if (file.size > MAX_SIZE_MB * 1024 * 1024) {
          toast.error(
            `File "${file.name}" is too large. Max size is ${MAX_SIZE_MB} MB.`
          );
          continue;
        }

        const formData = new FormData();
        formData.append('image', file);

        const res = await fetch('/api/v1/upload', {
          method: 'POST',
          body: formData,
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || `Upload failed for ${file.name}.`);
        }

        const { url, message } = await res.json();
        urls.push(url);
        if (message) toast.success(message);
      }
    } catch (error) {
      toast.error(error.message || 'Some images could not be uploaded.');
    } finally {
      if (urls.length > 0) {
        setValue((previous) => [...(previous || []), ...urls]);
      }
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      {multiple ? (
        <input
          type="file"
          multiple
          accept="image/*"
          aria-label={`Upload ${label}`}
          onChange={(e) => handleImagesUpload(e.target.files)}
          className="block min-h-12 w-full cursor-pointer rounded-lg border border-dashed border-border-subtle bg-app-bg p-2 text-sm text-text-secondary transition-colors file:mr-3 file:rounded-md file:border-0 file:bg-brand-teal file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:border-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        />
      ) : (
        <input
          type="file"
          accept="image/*"
          aria-label={`Upload ${label}`}
          required={required && !value}
          onChange={(e) => handleImageUpload(e.target.files[0])}
          className="block min-h-12 w-full cursor-pointer rounded-lg border border-dashed border-border-subtle bg-app-bg p-2 text-sm text-text-secondary transition-colors file:mr-3 file:rounded-md file:border-0 file:bg-brand-teal file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:border-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        />
      )}
      {value && !multiple && (
        <div className="relative size-40 overflow-hidden rounded-xl border border-border-subtle bg-app-bg shadow-sm">
          <Image
            src={value}
            alt="Uploaded image preview"
            fill
            className="object-cover"
          />
          <button
            type="button"
            aria-label="Remove image"
            onClick={() => setValue('')}
            className="absolute right-2 top-2 inline-flex size-8 items-center justify-center rounded-full bg-text-primary/75 text-white transition-colors hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
          >
            <MdClose aria-hidden="true" />
          </button>
        </div>
      )}
      {value && multiple && (
        <div className="flex flex-wrap gap-3">
          {(value || []).map((photo, index) => (
            <div
              key={index}
              className="relative size-24 overflow-hidden rounded-lg border border-border-subtle bg-app-bg sm:size-28"
            >
              <Image
                src={photo}
                alt={`Uploaded image ${index + 1}`}
                fill
                quality={40}
                className="object-cover"
              />
              <button
                type="button"
                aria-label={`Remove image ${index + 1}`}
                onClick={() =>
                  setValue((previous) =>
                    (previous || []).filter((_, photoIndex) => photoIndex !== index)
                  )
                }
                className="absolute right-1 top-1 inline-flex size-7 items-center justify-center rounded-full bg-text-primary/75 text-white transition-colors hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
              >
                <MdClose aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
      {!value && !multiple && (
        <div className="flex items-center gap-2 text-xs text-text-meta">
          <MdImage aria-hidden="true" className="text-base" />
          JPG, PNG, GIF or WEBP · Maximum {MAX_SIZE_MB} MB
        </div>
      )}
    </div>
  );
};

export default ImageInput;
