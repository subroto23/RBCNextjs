import { SITE } from "@/config/site";

// Android robot head (simple glyph, no store branding — the app is a direct download).
const AndroidIcon = ({ size = 24 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
    <path d="M17.6 9.48 19.44 6.3a.38.38 0 0 0-.66-.38l-1.87 3.23a11.43 11.43 0 0 0-9.82 0L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48A10.78 10.78 0 0 0 1 18h22a10.78 10.78 0 0 0-5.4-8.52ZM7 15.25A1.25 1.25 0 1 1 8.25 14 1.25 1.25 0 0 1 7 15.25Zm10 0A1.25 1.25 0 1 1 18.25 14 1.25 1.25 0 0 1 17 15.25Z" />
  </svg>
);

/**
 * Standard app-store style download badge.
 * size: "sm" for the top bar, "md" for footer / menus.
 */
const AppBadge = ({ size = "md", className = "", compactOnMobile = false }) => {
  const sm = size === "sm";
  return (
    <a
      href={SITE.appDownloadUrl}
      download
      rel="noopener"
      aria-label="রূপসী বাংলা ক্লাবের Android অ্যাপ ডাউনলোড করুন"
      className={`inline-flex items-center rounded-lg bg-black text-white ring-1 ring-white/20 transition hover:bg-[#1a1a1a] hover:ring-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3ddc84] ${
        sm ? (compactOnMobile ? "h-7 gap-1.5 px-1.5 sm:px-2.5" : "h-7 gap-1.5 px-2.5") : "h-12 gap-2.5 px-4"
      } ${className}`}
      style={{ backgroundColor: "#000", color: "#fff" }}
    >
      <span style={{ color: "#3ddc84" }}>
        <AndroidIcon size={sm ? 16 : 26} />
      </span>
      {sm ? (
        <span className={`text-xs font-semibold leading-none ${compactOnMobile ? "hidden sm:inline" : ""}`}>অ্যাপ ডাউনলোড</span>
      ) : (
        <span className="text-left leading-tight">
          <span className="block text-[10px] text-white/70">ডাউনলোড করুন</span>
          <span className="block text-[15px] font-semibold">Android অ্যাপ</span>
        </span>
      )}
    </a>
  );
};

export default AppBadge;
