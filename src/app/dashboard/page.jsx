"use client";
import { useContext } from "react";
import Link from "next/link";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import Icon from "@/Components/Icon/Icon";
import { DASHBOARD_NAV, ROLE_LABELS } from "./navigation";
import { HUBS } from "./hubs";
import { downloadFile } from "@/lib/api";
import { notifyError } from "@/Components/ui/feedback";

const HUB_OF = {
  "/dashboard/finance": "finance",
  "/dashboard/dues-center": "dues",
  "/dashboard/pronami": "pronami",
  "/dashboard/content": "content",
  "/dashboard/members": "members",
  "/dashboard/settings": "settings",
  "/dashboard/tools": "tools",
};
const canSee = (roles, role) => !roles || roles.includes(role);

/** Dashboard home: one card per hub with shortcuts to the tabs this role can use. */
const DashboardHome = () => {
  const { user } = useContext(AuthContext);
  const { data } = useGetSingleUserQuery(undefined, { skip: !user });
  const role = data?.role || "user";

  const cards = DASHBOARD_NAV.flatMap((s) => s.items)
    .filter((i) => !i.exact && canSee(i.roles, role))
    .map((i) => ({ ...i, tabs: HUB_OF[i.href] ? HUBS[HUB_OF[i.href]].tabs.filter((t) => canSee(t.roles, role)) : [] }));

  return (
    <div className="page-shell">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">স্বাগতম</p>
          <h1 className="page-title">{user?.displayName || data?.name || "সদস্য"}</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="chip chip-accent">{ROLE_LABELS[role] || role}</span>
          <Link href="/" className="btn-soft">
            <Icon name="home" size={16} /> ওয়েবসাইট দেখুন
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => {
          const head = (
            <>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rbc-brand/10 text-rbc-brand transition group-hover:bg-rbc-brand group-hover:text-white">
                <Icon name={c.icon} size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold">{c.label}</span>
                {c.hint && <span className="block truncate text-xs text-muted">{c.hint}</span>}
              </span>
              <Icon name={c.download || c.external ? "download" : "arrowRight"} size={16} className="text-muted" />
            </>
          );
          return (
            <div key={c.href} className="surface-card flex flex-col p-4">
              {c.download ? (
                <button type="button" onClick={() => downloadFile(c.href, c.download).catch((err) => notifyError(err))} className="group flex w-full items-center gap-4 text-left">
                  {head}
                </button>
              ) : c.external ? (
                <a href={c.href} download rel="noopener" className="group flex items-center gap-4">
                  {head}
                </a>
              ) : (
                <Link href={c.href} className="group flex items-center gap-4">
                  {head}
                </Link>
              )}
              {c.tabs.length > 1 && (
                <div className="mt-4 flex flex-wrap gap-2 border-t border-[rgb(var(--line))] pt-4">
                  {c.tabs.map((t) => (
                    <Link key={t.key} href={`${c.href}?tab=${t.key}`} className="chip chip-muted transition hover:bg-[rgb(var(--brand)/0.12)] hover:text-[rgb(var(--brand))]">
                      {t.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DashboardHome;
