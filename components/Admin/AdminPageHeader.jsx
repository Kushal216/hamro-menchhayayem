export default function AdminPageHeader({ eyebrow, title, description }) {
  return (
    <header className="mb-8 flex flex-col gap-3">
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
          {eyebrow}
        </p>
      )}
      <div>
        <h1 className="text-2xl font-bold leading-tight text-text-primary sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-3xl text-sm leading-6 text-text-secondary sm:text-base">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
