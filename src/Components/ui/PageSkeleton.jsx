const Bar = ({ className = "" }) => <div className={`animate-pulse rounded-xl bg-[rgb(var(--ink)/0.07)] ${className}`} />;

/** Placeholder that mirrors the real page layout while data loads. */
const PageSkeleton = ({ variant = "list" }) => (
  <div className="page-shell" aria-busy="true" aria-label="লোড হচ্ছে">
    <Bar className="h-8 w-56" />
    <Bar className="mt-3 h-4 w-80 max-w-full" />
    {variant === "news" ? (
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="surface-card overflow-hidden">
            <Bar className="aspect-[16/10] rounded-none" />
            <div className="space-y-2 p-4">
              <Bar className="h-5 w-11/12" />
              <Bar className="h-4 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    ) : (
      <>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Bar key={i} className="h-20" />
          ))}
        </div>
        <div className="surface-card mt-6 space-y-3 p-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <Bar key={i} className="h-10" />
          ))}
        </div>
      </>
    )}
  </div>
);

export default PageSkeleton;
