"use client";
import { Suspense, useContext, useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import Icon from "@/Components/Icon/Icon";
import PageSkeleton from "@/Components/ui/PageSkeleton";
import EmptyState from "@/Components/ui/EmptyState";
import { HUBS } from "./hubs";
import { HubContext } from "@/Components/ui/HubContext";

/** Tabs for one hub, filtered by the user's role; the open tab lives in ?tab=. */
const Hub = ({ hubKey }) => {
  const hub = HUBS[hubKey];
  const { user } = useContext(AuthContext);
  const { data } = useGetSingleUserQuery(undefined, { skip: !user });
  const role = data?.role || "user";
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const barRef = useRef(null);

  const tabs = hub.tabs.filter((t) => !t.roles || t.roles.includes(role));
  const active = tabs.find((t) => t.key === params.get("tab")) || tabs[0];

  // Keep the active tab visible in the scrollable bar on small screens.
  useEffect(() => {
    barRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [active?.key]);

  if (!tabs.length) {
    return (
      <div className="page-shell">
        <EmptyState title="এই অংশ দেখার অনুমতি নেই" text="আপনার রোলের জন্য এখানে কোনো বিভাগ নেই।" />
      </div>
    );
  }

  const Active = active.Component;
  return (
    <>
      <div className="sticky top-16 z-30 border-b border-[rgb(var(--line))] bg-[rgb(var(--surface-2)/0.92)] backdrop-blur lg:top-0">
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted">
            <Icon name={hub.icon} size={16} /> {hub.title}
          </p>
          {tabs.length > 1 && (
            <div ref={barRef} role="tablist" aria-label={hub.title} className="-mb-px flex gap-1 overflow-x-auto">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={t === active}
                  onClick={() => router.replace(`${pathname}?tab=${t.key}`, { scroll: false })}
                  className={`flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-3 pb-3 text-sm font-semibold transition ${
                    t === active ? "border-[rgb(var(--brand))] text-[rgb(var(--brand))]" : "border-transparent text-muted hover:text-[rgb(var(--ink))]"
                  }`}
                >
                  <Icon name={t.icon} size={16} /> {t.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div role="tabpanel" key={active.key}>
        <HubContext.Provider value={true}>
          <Active />
        </HubContext.Provider>
      </div>
    </>
  );
};

const TabHub = ({ hub }) => (
  <Suspense fallback={<PageSkeleton />}>
    <Hub hubKey={hub} />
  </Suspense>
);

export default TabHub;
