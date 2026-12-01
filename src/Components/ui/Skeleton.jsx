const Skeleton = ({ rows = 5 }) => (
  <div className="surface-card space-y-3 p-5" aria-busy="true" aria-label="লোড হচ্ছে">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="h-10 animate-pulse rounded-xl bg-gray-100" style={{ opacity: 1 - i * 0.12 }} />
    ))}
  </div>
);

export default Skeleton;
