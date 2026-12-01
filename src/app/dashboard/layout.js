"use client";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import Image from "@/Components/ui/SmartImage";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import PageSkeleton from "@/Components/ui/PageSkeleton";
import ThemeToggle from "@/Components/Theme/ThemeToggle";
import Icon from "@/Components/Icon/Icon";
import { LoadFailed } from "@/middleware/withRole";
import useLogout from "@/Components/AuthProvider/useLogout";
import { DASHBOARD_NAV, ROLE_LABELS, isNavActive } from "./navigation";
import { downloadFile } from "@/lib/api";
import { notifyError } from "@/Components/ui/feedback";

/** Sidebar items marked `download` fetch a protected file with the login token. */
const downloadProtected = (item) => downloadFile(item.href, item.download).catch((err) => notifyError(err));

const canSee = (roles, role) => !roles || roles.includes(role);

const Sidebar = ({ sections, pathname, onNavigate }) => (
  <nav className="flex flex-col gap-6" aria-label="ড্যাশবোর্ড মেনু">
    {sections.map((section) => (
      <div key={section.title}>
        <p className="mb-2 px-3 text-[11px] font-semibold text-white/50">
          {section.title}
        </p>
        <ul className="flex flex-col gap-0.5">
          {section.items.map((item) => {
            const active = isNavActive(item, pathname);
            const className = `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.93rem] transition-colors ${
              active ? "bg-[#ffffff] text-[#2a2185] font-semibold shadow-sm" : "text-white/80 hover:bg-white/10 hover:text-white"
            }`;
            const inner = (
              <>
                <span
                  className={`grid h-8 w-8 place-items-center rounded-lg transition-colors ${
                    active ? "bg-[#f2b134]/25 text-[#c2580f]" : "bg-white/10 text-white/80 group-hover:text-white"
                  }`}
                >
                  <Icon name={item.icon} size={16} />
                </span>
                <span className="truncate">{item.label}</span>
              </>
            );
            return (
              <li key={item.href}>
                {item.download ? (
                  <button type="button" className={`${className} w-full text-left`} onClick={() => downloadProtected(item)}>
                    {inner}
                  </button>
                ) : item.external ? (
                  <a href={item.href} className={className} download rel="noopener">
                    {inner}
                  </a>
                ) : (
                  <Link href={item.href} className={className} onClick={onNavigate} aria-current={active ? "page" : undefined}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    ))}
  </nav>
);

const DashboardLayout = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const { data, isError, refetch } = useGetSingleUserQuery(undefined, { skip: !user });
  // Show the full-screen loader only until the first answer arrives. Later
  // refetches must not unmount the page, or every remount re-triggers them.
  const settled = useRef(false);
  if (data || isError) settled.current = true;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const logout = useLogout();

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  useEffect(() => setOpen(false), [pathname]);

  const role = data?.role || "user";
  const sections = useMemo(
    () =>
      DASHBOARD_NAV.filter((section) => canSee(section.roles, role))
        .map((section) => ({ ...section, items: section.items.filter((item) => canSee(item.roles, role)) }))
        .filter((section) => section.items.length),
    [role],
  );

  if (!loading && !user) return null;

  // The shell (sidebar / top bar) is always shown; only the content area
  // switches between loading, error and the page itself.
  const pending = loading || (user && !settled.current);
  const failed = !pending && !data && isError;
  const displayName = user?.displayName || data?.name || "সদস্য";

  const panel = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-2 pb-6">
        {pending ? (
          <span className="h-12 w-12 animate-pulse rounded-2xl bg-white/15" />
        ) : user?.photoURL ? (
          <Image src={user.photoURL} alt="" width={48} height={48} className="h-12 w-12 rounded-2xl object-cover ring-2 ring-white/30" />
        ) : (
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-lg font-bold text-white">
            {(displayName || user?.email || "?").slice(0, 1)}
          </span>
        )}
        <div className="min-w-0">
          {pending ? (
            <>
              <span className="block h-4 w-28 animate-pulse rounded bg-white/15" />
              <span className="mt-2 block h-4 w-16 animate-pulse rounded-full bg-white/10" />
            </>
          ) : (
            <>
              <p className="truncate font-semibold text-white">{displayName}</p>
              <span className="mt-1 inline-block rounded-full bg-[#f2b134] px-2 py-0.5 text-[11px] font-bold text-[#3a2304]">
                {failed ? "অজানা" : ROLE_LABELS[role] || role}
              </span>
            </>
          )}
        </div>
      </div>
      <div className="-mx-1 flex-1 overflow-y-auto px-1 pb-6">
        {pending || failed ? (
          <div className="flex flex-col gap-2 px-1" aria-hidden="true">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} className={`h-10 rounded-xl bg-white/10 ${pending ? "animate-pulse" : "opacity-50"}`} />
            ))}
          </div>
        ) : (
          <Sidebar sections={sections} pathname={pathname} onNavigate={() => setOpen(false)} />
        )}
      </div>
      <div className="flex items-center gap-2 border-t border-white/10 pt-4">
        <Link href="/" className="flex flex-1 items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white">
          <Icon name="home" size={16} /> হোম পেজ
        </Link>
        <button type="button" onClick={logout} className="grid h-10 w-10 place-items-center rounded-xl border border-white/25 bg-white/10 text-white transition hover:bg-[rgb(217_64_58/0.6)]" aria-label="লগ আউট" title="লগ আউট">
          <Icon name="logout" size={18} />
        </button>
        <ThemeToggle />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      {/* Desktop sidebar */}
      <aside className="dash-aside sticky top-0 hidden h-screen p-5 lg:block">{panel}</aside>

      {/* Mobile top bar + drawer */}
      <header className="dash-aside sticky top-0 z-40 flex items-center justify-between px-4 py-3 lg:hidden">
        <button type="button" onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white" aria-label="মেনু খুলুন">
          <Icon name="menu" />
        </button>
        <p className="font-semibold text-white">ড্যাশবোর্ড</p>
        <ThemeToggle />
      </header>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <button type="button" className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} aria-label="মেনু বন্ধ করুন" />
          <aside className="dash-aside absolute inset-y-0 left-0 w-[86%] max-w-xs p-5 shadow-2xl">
            <button type="button" onClick={() => setOpen(false)} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-lg text-white/80 hover:bg-white/10" aria-label="মেনু বন্ধ করুন">
              <Icon name="close" />
            </button>
            {panel}
          </aside>
        </div>
      )}

      <main className="min-w-0 pb-20">
        {pending ? (
          <PageSkeleton />
        ) : failed ? (
          <LoadFailed onRetry={refetch} title="অ্যাকাউন্টের তথ্য লোড করা যায়নি" />
        ) : (
          children
        )}
      </main>
    </div>
  );
};

export default DashboardLayout;
