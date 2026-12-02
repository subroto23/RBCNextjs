/* Rupashi Bangla Club — service worker (PWA).
 *
 * - /_next/static (hashed, never changes): cache first.
 * - Images: show the cached copy, refresh it in the background (max 120).
 * - Pages: network first so content is always fresh; offline → last copy of
 *   that page, or the /offline page.
 * - API calls, auth, dashboard data and anything that is not GET: never cached.
 *
 * Push notifications are handled by /firebase-messaging-sw.js (its own scope).
 */
const VERSION = "v1";
const STATIC = `rbc-static-${VERSION}`;
const PAGES = `rbc-pages-${VERSION}`;
const IMAGES = `rbc-images-${VERSION}`;
const OFFLINE_URL = "/offline";
const PRECACHE = [OFFLINE_URL, "/Logo.jpg", "/icons/icon-192.png", "/icons/icon-512.png"];
const MAX_PAGES = 40;
const MAX_IMAGES = 120;
// Pages that show personal data or forms: always from the network, never stored.
const PRIVATE_PAGES = /^\/(dashboard|login|signup|reset-password|pujacada|pujacalculation|earn-view|spend-view)(\/|$)/;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(STATIC).then((cache) => cache.addAll(PRECACHE)));
  // The new version waits until the page asks it to take over (update prompt).
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([STATIC, PAGES, IMAGES]);
      for (const key of await caches.keys()) if (key.startsWith("rbc-") && !keep.has(key)) await caches.delete(key);
      if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

const trim = async (cacheName, max) => {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
};

const cacheFirst = async (request) => {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) (await caches.open(STATIC)).put(request, response.clone());
  return response;
};

const staleWhileRevalidate = async (event, request) => {
  const cache = await caches.open(IMAGES);
  const cached = await cache.match(request);
  const refresh = fetch(request)
    .then((response) => {
      // Opaque (cross-origin, no-cors) images are fine to keep as well.
      if (response.ok || response.type === "opaque") {
        cache.put(request, response.clone()).then(() => trim(IMAGES, MAX_IMAGES));
      }
      return response;
    })
    .catch(() => cached);
  if (cached) {
    event.waitUntil(refresh);
    return cached;
  }
  return refresh;
};

const networkFirstPage = async (event, request, url) => {
  try {
    const preloaded = await event.preloadResponse;
    const response = preloaded || (await fetch(request));
    if (response.ok && !PRIVATE_PAGES.test(url.pathname)) {
      const copy = response.clone();
      event.waitUntil(caches.open(PAGES).then((cache) => cache.put(request, copy)).then(() => trim(PAGES, MAX_PAGES)));
    }
    return response;
  } catch {
    return (await caches.match(request, { ignoreSearch: true })) || (await caches.match(OFFLINE_URL)) || Response.error();
  }
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // Images from any host (news photos, banners).
  if (request.destination === "image" || url.pathname.startsWith("/_next/image")) {
    event.respondWith(staleWhileRevalidate(event, request));
    return;
  }

  // Everything else from other hosts (API, Firebase, analytics): leave alone.
  if (url.origin !== self.location.origin) return;

  // Never touch API routes, service workers or Next.js data requests.
  if (url.pathname.startsWith("/api/") || url.pathname.endsWith("sw.js") || request.headers.get("RSC") || url.searchParams.has("_rsc")) return;

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/") || url.pathname === "/Logo.jpg") {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(networkFirstPage(event, request, url));
  }
});
