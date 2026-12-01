/** Lightweight page loader (no header, no extra JS). */
const LoadingSpenieer = ({ label = "লোড হচ্ছে…", fullScreen = false }) => (
  <div className={`grid place-items-center ${fullScreen ? "min-h-screen" : "min-h-[60vh]"}`} role="status" aria-live="polite">
    <div className="flex flex-col items-center gap-3 text-sm text-muted">
      <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-[rgb(var(--brand)/0.2)] border-t-[rgb(var(--brand))]" />
      {label}
    </div>
  </div>
);

export default LoadingSpenieer;
