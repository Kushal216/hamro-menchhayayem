import Container from './Container';

function SkeletonBlock({ className }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-skeleton motion-reduce:animate-none ${className}`}
    />
  );
}

export default function LoadingSkeleton({
  showGallery = false,
  showLocation = false,
  showPhone = false,
}) {
  return (
    <div
      role="status"
      aria-label="विवरण लोड हुँदैछ"
      className="min-h-[60vh]"
    >
      <span className="sr-only">विवरण लोड हुँदैछ</span>
      <Container>
        <div className="flex flex-col gap-6">
          <SkeletonBlock className="h-8 w-28 rounded-full" />
          <SkeletonBlock className="h-9 w-2/3 rounded-md" />
          <div
            className={`grid grid-cols-1 items-stretch gap-4 ${
              showGallery
                ? 'md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'
                : 'md:justify-items-center'
            }`}
          >
            <div className={showGallery ? 'w-full' : 'w-full md:max-w-4xl'}>
              <SkeletonBlock className="aspect-video w-full rounded-md" />
            </div>
            {showGallery && (
              <div className="flex aspect-video flex-col gap-3 rounded-md bg-surface p-4 shadow-sm md:aspect-auto md:h-full">
                <div className="flex items-center justify-between gap-2">
                  <SkeletonBlock className="h-6 w-28 rounded" />
                  <SkeletonBlock className="h-8 w-24 rounded" />
                </div>
                <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-2">
                  {Array.from({ length: 6 }, (_, index) => (
                    <SkeletonBlock
                      key={index}
                      className="min-h-0 rounded-sm"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          {(showLocation || showPhone) && (
            <section className="space-y-3 rounded-md bg-surface p-4 shadow-sm">
              <SkeletonBlock className="h-6 w-40 rounded" />
              <div className="flex flex-wrap gap-3">
                {showLocation && (
                  <SkeletonBlock className="h-11 w-44 rounded-md" />
                )}
                {showPhone && (
                  <SkeletonBlock className="h-11 w-36 rounded-md" />
                )}
              </div>
            </section>
          )}
          <div className="space-y-4 rounded-md bg-surface p-6 shadow-sm lg:p-8">
            <SkeletonBlock className="h-4 w-full rounded" />
            <SkeletonBlock className="h-4 w-11/12 rounded" />
            <SkeletonBlock className="h-4 w-4/5 rounded" />
            <SkeletonBlock className="h-6 w-2/3 rounded" />
            <SkeletonBlock className="h-4 w-full rounded" />
            <SkeletonBlock className="h-4 w-10/12 rounded" />
            <SkeletonBlock className="h-4 w-3/4 rounded" />
            <SkeletonBlock className="h-6 w-1/2 rounded" />
            <SkeletonBlock className="h-4 w-full rounded" />
            <SkeletonBlock className="h-4 w-9/12 rounded" />
          </div>
        </div>
      </Container>
    </div>
  );
}
