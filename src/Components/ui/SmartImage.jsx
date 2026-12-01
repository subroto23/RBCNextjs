"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const isUsable = (src) => typeof src === "string" && /^(https?:\/\/|\/|data:image\/)/.test(src.trim());

/**
 * Some saved links point at another site's Next.js optimizer
 * (".../_next/image?url=<real image>&w=..."). Loading those optimizes the
 * image twice through a slow round-trip, so use the real image URL instead.
 */
export const unwrapImageUrl = (src) => {
  if (typeof src !== "string") return src;
  let url = src.trim();
  for (let i = 0; i < 3 && /\/_next\/image\?/.test(url); i++) {
    try {
      const inner = new URL(url, "https://x.invalid").searchParams.get("url");
      if (!inner) break;
      url = inner;
    } catch {
      break;
    }
  }
  return url;
};

/**
 * next/image with a safety net. Admins paste images from many hosts, and some
 * of them refuse the optimizer or are plain http. When optimizing fails we
 * load the original URL directly, and if that fails too we show a placeholder
 * instead of a broken image.
 */
const SmartImage = ({ src, alt = "", className = "", fallbackLabel = "রূপসী বাংলা ক্লাব", ...props }) => {
  const clean = isUsable(src) ? unwrapImageUrl(src) : null;
  const [stage, setStage] = useState(clean ? (clean.startsWith("data:") ? 1 : 0) : 2);

  useEffect(() => {
    setStage(clean ? (clean.startsWith("data:") ? 1 : 0) : 2);
  }, [clean]);

  if (stage === 2) {
    const fill = props.fill;
    return (
      <span
        role="img"
        aria-label={alt || fallbackLabel}
        className={`img-fallback ${fill ? "absolute inset-0" : "block"} ${className}`}
        style={fill ? undefined : { width: props.width, height: props.height, maxWidth: "100%" }}
      >
        <span className="px-3 text-center text-xs font-semibold opacity-70">{fallbackLabel}</span>
      </span>
    );
  }

  return (
    <Image
      {...props}
      src={clean}
      alt={alt}
      className={className}
      unoptimized={stage === 1 || props.unoptimized}
      onError={() => setStage((s) => s + 1)}
    />
  );
};

export default SmartImage;
