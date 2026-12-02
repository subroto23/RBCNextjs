import { SEO_EN, SITE } from "@/config/site";

// Web app manifest (served at /manifest.webmanifest): lets the site be
// installed on phones and computers like an app.
export default function manifest() {
  return {
    id: "/",
    name: `${SITE.name} — ${SEO_EN.name}`,
    short_name: "রূপসী বাংলা",
    description: SEO_EN.description,
    lang: "bn",
    dir: "ltr",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "portrait",
    background_color: "#f5f4fb",
    theme_color: "#2a2185",
    categories: ["news", "social", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "সকল সংবাদ", short_name: "সংবাদ", url: "/posts/all?source=pwa", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "উৎসবের তালিকা", short_name: "উৎসব", url: "/upcomming?source=pwa", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "ড্যাশবোর্ড", short_name: "ড্যাশবোর্ড", url: "/dashboard?source=pwa", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
