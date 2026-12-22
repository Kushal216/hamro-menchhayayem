import Container from './Container';

function SkeletonBlock({ className }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-[#E5E7EB] motion-reduce:animate-none ${className}`}
    />
  );
}

export default function LoadingSkeleton({ showGallery = false, showLocation = false }) {
  return (
    <div
      role="status"
      aria-label="विवरण लोड हुँदैछ"
      className="min-h-[60vh] bg-[#F3F4F6]"
    >
      <span className="sr-only">विवरण लोड हुँदैछ</span>
      <Container>
        <div className="flex flex-col gap-6">
          <SkeletonBlock className="h-8 w-28 rounded-full" />
          <SkeletonBlock className="h-9 w-2/3 rounded-md" />
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div className="order-1 flex flex-col gap-3 md:order-2">
              <SkeletonBlock className="aspect-video w-full rounded-md" />
              {showLocation && (
                <SkeletonBlock className="h-11 w-2/3 rounded-md" />
              )}
              {showGallery && (
                <div className="space-y-3 rounded-md bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <SkeletonBlock className="h-6 w-28 rounded" />
                    <SkeletonBlock className="h-8 w-24 rounded" />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {Array.from({ length: 6 }, (_, index) => (
                      <SkeletonBlock
                        key={index}
                        className="aspect-square rounded-sm"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="order-2 space-y-4 rounded-md bg-white p-6 shadow-sm md:order-1 lg:p-8">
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
        </div>
      </Container>
    </div>
  );
}
