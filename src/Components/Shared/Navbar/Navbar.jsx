"use client";
import { SITE } from "@/config/site";
import { useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import UseSingleUserCada from "@/Components/utils/SingleUserCada";
import ThemeToggle from "@/Components/Theme/ThemeToggle";
import Icon from "@/Components/Icon/Icon";
import SmartImage from "@/Components/ui/SmartImage";
import TodayStrip from "../TopDateTime/TodayDateTime";
import AppBadge from "@/Components/ui/AppBadge";
import useLogout from "@/Components/AuthProvider/useLogout";

export const APP_DOWNLOAD_URL = SITE.appDownloadUrl;

const buildLinks = (user, role) => {
  const links = [{ href: "/upcomming", label: "উৎসব" }];
  if (user && role && role !== "user") {
    links.push({ href: "/pujacada", label: "পূজার প্রণামী" }, { href: "/pujacalculation", label: "পূজার হিসাব" });
  }
  if (role === "rbc" || role === "admin") {
    links.push({ href: "/earn-view", label: "আয়ের বিবরণ" }, { href: "/spend-view", label: "ব্যয়ের বিবরণ" });
  }
  if (!user) links.push({ href: "/signup", label: "রেজিস্ট্রেশন" });
  return links;
};

const isActive = (pathname, href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

const UserMenu = ({ user, onLogout }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const initial = (user.displayName || user.email || "?").slice(0, 1).toUpperCase();
  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative block h-10 w-10 overflow-hidden rounded-full ring-2 ring-white/40 transition hover:ring-white"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="অ্যাকাউন্ট মেনু"
      >
        {user.photoURL ? (
          <SmartImage src={user.photoURL} alt="" fill sizes="40px" className="object-cover" fallbackLabel={initial} />
        ) : (
          <span className="grid h-full w-full place-items-center bg-white/20 font-bold text-white">{initial}</span>
        )}
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-12 z-50 w-60 overflow-hidden rounded-2xl border border-[rgb(var(--line))] bg-[rgb(var(--surface))] text-[rgb(var(--ink))] shadow-soft">
          <div className="border-b border-[rgb(var(--line))] px-4 py-3">
            <p className="truncate font-semibold">{user.displayName || "সদস্য"}</p>
            <p className="truncate text-xs text-muted">{user.email}</p>
          </div>
          <Link href="/dashboard" role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-[rgb(var(--brand)/0.08)]">
            <Icon name="grid" size={16} /> ড্যাশবোর্ড
          </Link>
          <Link href="/dashboard/profile" role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-[rgb(var(--brand)/0.08)]">
            <Icon name="user" size={16} /> প্রোফাইল
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onLogout?.();
            }}
            className="flex w-full items-center gap-2 border-t border-[rgb(var(--line))] px-4 py-3 text-left text-sm text-[rgb(var(--danger))] hover:bg-[rgb(var(--danger)/0.08)]"
          >
            <Icon name="logout" size={16} /> লগ আউট
          </button>
        </div>
      )}
    </div>
  );
};

/** Site header used by every public page: date strip, masthead and sticky menu. */
function Navbar() {
  const pathname = usePathname() || "/";
  const { user, loading } = useContext(AuthContext);
  const logout = useLogout();
  const { data } = useGetSingleUserQuery(undefined, { skip: !user });
  const dueCount = UseSingleUserCada();
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setDrawer(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const role = data?.role;
  const links = buildLinks(user, role);
  const dueAmount = role === "rbc" && Number(dueCount) > 0 ? Number(dueCount) * 50 : 0;

  return (
    <>
      <TodayStrip />
      <header className={`site-header sticky top-0 z-40 transition-shadow ${scrolled ? "shadow-lg" : ""}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl text-white hover:bg-white/10 lg:hidden"
            onClick={() => setDrawer(true)}
            aria-label="মেনু খুলুন"
          >
            <Icon name="menu" />
          </button>

          <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label="রূপসী বাংলা ক্লাব — হোম">
            <Image src="/Logo.jpg" alt="" width={40} height={40} priority className="h-10 w-10 rounded-lg object-contain bg-white ring-2 ring-white/40" />
            {/* Mobile shows the logo alone; the name appears from tablet width up. */}
            <span className="hidden min-w-0 leading-tight md:block">
              <span className="block truncate text-lg font-bold text-white">রূপসী বাংলা ক্লাব</span>
              <span className="block text-xs text-white/70">কাদিরদী, বোয়ালমারী, ফরিদপুর</span>
            </span>
          </Link>

          <nav className="ml-6 hidden flex-1 items-center gap-1 lg:flex" aria-label="প্রধান মেনু">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(pathname, l.href) ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-[0.95rem] font-medium transition ${
                  isActive(pathname, l.href) ? "bg-[#ffffff] text-[#2a2185]" : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            {dueAmount > 0 && (
              <Link href="/dashboard/dues-center?tab=my" className="hidden rounded-full bg-[#f2b134] px-3 py-1 text-xs font-bold text-[#3a2304] sm:inline-block">
                বকেয়া {dueAmount} ৳
              </Link>
            )}
            <ThemeToggle />
            {loading ? (
              <span className="block h-10 w-10 animate-pulse rounded-full bg-white/20" />
            ) : user?.email ? (
              <UserMenu user={user} onLogout={logout} />
            ) : (
              <Link href="/login" className="rounded-xl bg-[#ffffff] px-4 py-2 text-sm font-semibold text-[#2a2185] transition hover:bg-[#ffffff]/90">
                লগইন
              </Link>
            )}
          </div>
        </div>
      </header>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="মেনু">
          <button type="button" className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setDrawer(false)} aria-label="মেনু বন্ধ করুন" />
          <aside className="absolute inset-y-0 left-0 flex w-[84%] max-w-xs flex-col bg-[rgb(var(--surface))] shadow-2xl">
            <div className="site-header flex items-center justify-between px-4 py-4">
              <span className="font-bold text-white">রূপসী বাংলা ক্লাব</span>
              <button type="button" onClick={() => setDrawer(false)} className="grid h-9 w-9 place-items-center rounded-lg text-white hover:bg-white/10" aria-label="মেনু বন্ধ করুন">
                <Icon name="close" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`mb-1 flex items-center justify-between rounded-xl px-4 py-3 font-medium ${
                    isActive(pathname, l.href) ? "bg-[rgb(var(--brand)/0.1)] text-[rgb(var(--brand))]" : "hover:bg-[rgb(var(--ink)/0.05)]"
                  }`}
                >
                  {l.label}
                  <Icon name="arrowRight" size={16} />
                </Link>
              ))}
              {user && (
                <Link href="/dashboard" className="mt-2 flex items-center gap-2 rounded-xl bg-[rgb(var(--brand-solid))] px-4 py-3 font-semibold text-white">
                  <Icon name="grid" size={16} /> ড্যাশবোর্ড
                </Link>
              )}
            </nav>
            <div className="m-3 flex justify-center">
              <AppBadge />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

export default Navbar;
