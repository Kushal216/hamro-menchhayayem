import Container from './Container';

function SkeletonBar({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-[#E5E7EB] motion-reduce:animate-none ${className}`}
    />
  );
}

function PageLoadingShell({ children, className = '' }) {
  return (
    <div
      role="status"
      aria-label="पृष्ठ लोड हुँदैछ"
      className={`min-h-[60vh] ${className}`}
    >
      <span className="sr-only">पृष्ठ लोड हुँदैछ</span>
      <Container>{children}</Container>
    </div>
  );
}

function LoadingTitle({ subtitle = false }) {
  return (
    <header className="flex flex-col gap-3">
      <SkeletonBar className="h-9 w-48 rounded" />
      {subtitle && <SkeletonBar className="h-4 w-2/3 max-w-xl rounded" />}
    </header>
  );
}

function TextLines({ count = 3 }) {
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: count }, (_, index) => (
        <SkeletonBar
          key={index}
          className={`h-4 rounded ${
            index % 3 === 0 ? 'w-full' : index % 3 === 1 ? 'w-11/12' : 'w-4/5'
          }`}
        />
      ))}
    </div>
  );
}

export function DirectoryPageSkeleton({
  columns = 'md:grid-cols-2 lg:grid-cols-3',
}) {
  return (
    <PageLoadingShell>
      <div className="flex flex-col gap-6">
        <LoadingTitle subtitle />
        <div className={`grid grid-cols-1 items-stretch gap-4 md:gap-6 ${columns}`}>
          {Array.from({ length: 6 }, (_, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-md bg-white shadow-sm"
            >
              <SkeletonBar className="aspect-video w-full" />
              <div className="flex flex-col gap-3 p-4 md:p-6">
                <SkeletonBar className="h-6 w-3/4 rounded" />
                <SkeletonBar className="h-4 w-1/2 rounded" />
                <TextLines count={3} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </PageLoadingShell>
  );
}

export function HomePageSkeleton() {
  return (
    <PageLoadingShell className="bg-[#F3F4F6]">
      <div className="flex flex-col gap-8">
        <SkeletonBar className="aspect-[2.4/1] w-full rounded-md" />
        <section className="flex flex-col gap-4">
          <SkeletonBar className="h-7 w-48 rounded" />
          <div className="grid grid-cols-3 gap-2 md:gap-6">
            {Array.from({ length: 3 }, (_, index) => (
              <SkeletonBar
                key={index}
                className="min-h-28 rounded-md md:min-h-56"
              />
            ))}
          </div>
        </section>
        <section className="flex flex-col gap-4">
          <SkeletonBar className="h-7 w-40 rounded" />
          <div className="flex flex-col gap-4">
            {Array.from({ length: 2 }, (_, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 rounded-md bg-white p-4 shadow-sm md:p-6"
              >
                <SkeletonBar className="h-6 w-3/4 rounded" />
                <TextLines count={2} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLoadingShell>
  );
}

export function AboutPageSkeleton() {
  return (
    <PageLoadingShell>
      <div className="mx-auto flex max-w-3xl flex-col gap-12">
        <LoadingTitle subtitle />
        <section className="flex flex-col gap-4 rounded-md bg-white p-6 shadow-sm lg:p-8">
          <SkeletonBar className="h-7 w-32 rounded" />
          <TextLines count={12} />
        </section>
        <section className="flex flex-col gap-4">
          <SkeletonBar className="h-7 w-32 rounded" />
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            {Array.from({ length: 2 }, (_, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-5 rounded-md bg-white p-6 shadow-sm"
              >
                <SkeletonBar className="size-24 rounded-full" />
                <SkeletonBar className="h-6 w-36 rounded" />
                <SkeletonBar className="h-4 w-28 rounded" />
                <div className="flex w-full justify-center gap-3 border-t border-[#D1D5DB] pt-3">
                  {Array.from({ length: 4 }, (_, iconIndex) => (
                    <SkeletonBar
                      key={iconIndex}
                      className="size-9 rounded-full"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLoadingShell>
  );
}

function ContactTableSkeleton() {
  return (
    <section className="overflow-hidden rounded-md bg-white shadow-sm">
      <SkeletonBar className="h-12 w-full" />
      <div className="overflow-x-auto">
        <div className="min-w-[36rem]">
          <div className="grid grid-cols-3 gap-4 bg-[#E7F3EF] px-4 py-3 sm:px-6">
            {Array.from({ length: 3 }, (_, index) => (
              <SkeletonBar key={index} className="h-5 w-3/4 rounded" />
            ))}
          </div>
          <div className="divide-y divide-[#D1D5DB]">
            {Array.from({ length: 4 }, (_, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-3 gap-4 px-4 py-4 sm:px-6">
                {Array.from({ length: 3 }, (_, cellIndex) => (
                  <SkeletonBar
                    key={cellIndex}
                    className={`h-4 rounded ${
                      cellIndex === 2 ? 'w-2/3' : 'w-4/5'
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactPageSkeleton() {
  return (
    <PageLoadingShell>
      <div className="flex flex-col gap-8">
        <LoadingTitle />
        <div className="flex flex-col gap-8">
          {Array.from({ length: 3 }, (_, index) => (
            <ContactTableSkeleton key={index} />
          ))}
        </div>
      </div>
    </PageLoadingShell>
  );
}

export function MunicipalityPageSkeleton() {
  return (
    <PageLoadingShell>
      <div className="flex flex-col gap-12">
        <LoadingTitle subtitle />
        <section className="flex flex-col gap-4 rounded-md bg-white p-6 shadow-sm lg:p-8">
          <SkeletonBar className="h-7 w-40 rounded" />
          <TextLines count={6} />
        </section>
        <section className="flex flex-col gap-4">
          <SkeletonBar className="h-7 w-36 rounded" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="space-y-3 rounded-md bg-white p-4 shadow-sm">
                <SkeletonBar className="h-5 w-1/2 rounded" />
                <SkeletonBar className="h-px w-full rounded" />
                <SkeletonBar className="h-4 w-3/4 rounded" />
              </div>
            ))}
          </div>
        </section>
        <section className="flex flex-col gap-4">
          <SkeletonBar className="h-7 w-40 rounded" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-3 rounded-md bg-white p-6 shadow-sm">
              <SkeletonBar className="h-6 w-1/2 rounded" />
              <TextLines count={6} />
            </div>
            <SkeletonBar className="aspect-video rounded-md" />
          </div>
        </section>
        <section className="flex flex-col gap-4">
          <SkeletonBar className="h-7 w-36 rounded" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="flex flex-col items-center gap-3 rounded-md bg-white p-6 shadow-sm">
                <SkeletonBar className="size-24 rounded-full" />
                <SkeletonBar className="h-5 w-32 rounded" />
                <SkeletonBar className="h-4 w-24 rounded" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLoadingShell>
  );
}

export function NoticesPageSkeleton() {
  return (
    <PageLoadingShell>
      <div className="flex flex-col gap-6">
        <LoadingTitle />
        <div className="flex flex-col gap-3 md:gap-4">
          {Array.from({ length: 2 }, (_, index) => (
            <article key={index} className="space-y-3 rounded-md bg-white p-4 shadow-sm md:p-6">
              <SkeletonBar className="h-6 w-4/5 rounded" />
              <SkeletonBar className="h-4 w-1/3 rounded" />
              <TextLines count={4} />
              <div className="flex gap-2">
                {Array.from({ length: 3 }, (_, imageIndex) => (
                  <SkeletonBar key={imageIndex} className="h-9 w-12 rounded-sm" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </PageLoadingShell>
  );
}

export function GalleryPageSkeleton() {
  return (
    <PageLoadingShell>
      <div className="flex flex-col gap-6">
        <SkeletonBar className="h-8 w-28 rounded-full" />
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }, (_, index) => (
            <SkeletonBar key={index} className="aspect-square rounded-md" />
          ))}
        </div>
      </div>
    </PageLoadingShell>
  );
}

export function PublicPageSkeleton() {
  return <DirectoryPageSkeleton />;
}

export function AdminPageSkeleton() {
  return (
    <div
      role="status"
      aria-label="प्रशासन पृष्ठ लोड हुँदैछ"
      className="min-h-[60vh] w-full space-y-6 p-4"
    >
      <span className="sr-only">प्रशासन पृष्ठ लोड हुँदैछ</span>
      <SkeletonBar className="h-8 w-48 rounded" />
      <section className="space-y-5 rounded-md bg-white p-5 shadow-sm">
        <SkeletonBar className="h-7 w-1/2 rounded" />
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="space-y-2">
            <SkeletonBar className="h-4 w-28 rounded" />
            <SkeletonBar className="h-11 w-full rounded-md" />
          </div>
        ))}
        <SkeletonBar className="h-11 w-36 rounded-md" />
      </section>
      <section className="space-y-4 rounded-md bg-white p-5 shadow-sm">
        <SkeletonBar className="h-6 w-40 rounded" />
        <SkeletonBar className="h-10 w-full rounded-md" />
        <SkeletonBar className="h-10 w-full rounded-md" />
      </section>
    </div>
  );
}

export function LoginPageSkeleton() {
  return (
    <div
      role="status"
      aria-label="लगइन पृष्ठ लोड हुँदैछ"
      className="flex min-h-[60vh] w-full items-center justify-center p-4"
    >
      <span className="sr-only">लगइन पृष्ठ लोड हुँदैछ</span>
      <section className="w-full space-y-5 rounded-md bg-white p-6 shadow-sm">
        <SkeletonBar className="mx-auto h-8 w-40 rounded" />
        <SkeletonBar className="h-11 w-full rounded-md" />
        <SkeletonBar className="h-11 w-full rounded-md" />
        <SkeletonBar className="h-11 w-full rounded-md" />
      </section>
    </div>
  );
}

export function DocsPageSkeleton() {
  return (
    <PageLoadingShell>
      <article className="flex flex-col gap-6 rounded-md bg-white p-6 shadow-sm lg:p-8">
        <LoadingTitle />
        <TextLines count={12} />
      </article>
    </PageLoadingShell>
  );
}
