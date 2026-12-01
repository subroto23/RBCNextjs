import { revalidatePath, revalidateTag } from "next/cache";
import { timingSafeEqual } from "crypto";

// Called by the backend whenever public content changes, so the static pages
// (and their cached API responses) are rebuilt on the next visit.
//
// POST /api/revalidate
// Header: x-revalidate-secret: <REVALIDATE_SECRET>
// Body:   { "type": "news", "id": "<post id>" }   or   { "tags": ["banners"] }

export const dynamic = "force-dynamic";

const TYPES = {
  news: { tags: ["news"], paths: ["/", "/posts/all", "/sitemap.xml"] },
  banners: { tags: ["banners"], paths: ["/"] },
  events: { tags: ["events"], paths: ["/", "/upcomming"] },
  puja: { tags: ["puja"], paths: ["/pujacalculation"] },
};
const ALLOWED_TAG = /^(news|banners|events|puja|post:[a-f0-9]{24})$/;

const sameSecret = (given) => {
  const expected = process.env.REVALIDATE_SECRET || "";
  if (!expected || typeof given !== "string") return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

export async function POST(request) {
  if (!sameSecret(request.headers.get("x-revalidate-secret"))) {
    return Response.json({ ok: false, message: "unauthorized" }, { status: 401 });
  }
  let body = {};
  try {
    body = await request.json();
  } catch {
    /* empty body */
  }

  const tags = new Set();
  const paths = new Set();
  const preset = TYPES[body.type];
  if (preset) {
    preset.tags.forEach((t) => tags.add(t));
    preset.paths.forEach((p) => paths.add(p));
  }
  if (body.type === "news" && /^[a-f0-9]{24}$/.test(String(body.id || ""))) {
    tags.add(`post:${body.id}`);
    paths.add(`/post/view/${body.id}`);
  }
  (Array.isArray(body.tags) ? body.tags : []).forEach((t) => ALLOWED_TAG.test(t) && tags.add(t));
  if (!tags.size) return Response.json({ ok: false, message: "nothing to revalidate" }, { status: 400 });

  tags.forEach((t) => revalidateTag(t));
  paths.forEach((p) => revalidatePath(p));
  return Response.json({ ok: true, tags: [...tags], paths: [...paths], at: new Date().toISOString() });
}
