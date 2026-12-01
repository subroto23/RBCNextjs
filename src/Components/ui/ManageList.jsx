"use client";
import { useState } from "react";
import Link from "next/link";
import PageHeader from "./PageHeader";
import Skeleton from "./Skeleton";
import EmptyState from "./EmptyState";
import Icon from "../Icon/Icon";
import FitImage from "./FitImage";
import { confirmAction, notifyError, notifySuccess } from "./feedback";

/**
 * Searchable list with edit / delete actions, used by the dashboard's
 * posts, festivals and headline pages.
 *
 * item shape after `map`: { id, title, subtitle?, image?, editHref? }
 */
const ManageList = ({ title, subtitle, createHref, createLabel = "নতুন যুক্ত করুন", items = [], isLoading, isError, onDelete, emptyText = "এখনো কিছু যুক্ত করা হয়নি" }) => {
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState(null);

  const shown = items.filter((i) => !query || `${i.title} ${i.subtitle || ""}`.toLowerCase().includes(query.trim().toLowerCase()));

  const remove = async (item) => {
    const ok = await confirmAction({ title: "মুছে ফেলবেন?", text: `"${item.title}" স্থায়ীভাবে মুছে যাবে।`, confirmText: "হ্যাঁ, মুছুন" });
    if (!ok) return;
    setBusyId(item.id);
    try {
      await onDelete(item.id);
      notifySuccess("মুছে ফেলা হয়েছে");
    } catch (err) {
      notifyError(err);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          createHref && (
            <Link href={createHref} className="btn-soft">
              <Icon name="plus" size={16} /> {createLabel}
            </Link>
          )
        }
      />

      {items.length > 4 && (
        <label className="relative !my-0 mb-4 block sm:max-w-xs">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <Icon name="search" size={16} />
          </span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="খুঁজুন…" className="input-rbc pl-10" />
        </label>
      )}

      <div className="mt-4">
        {isLoading ? (
          <Skeleton rows={6} />
        ) : isError ? (
          <EmptyState title="তথ্য লোড করা যায়নি" text="পেজটি আবার লোড করে দেখুন।" />
        ) : !shown.length ? (
          <EmptyState title={query ? "কিছু পাওয়া যায়নি" : emptyText} />
        ) : (
          <ul className="surface-card divide-y divide-[rgb(var(--line))] overflow-hidden">
            {shown.map((item) => (
              <li key={item.id} className="flex items-center gap-3 px-3 py-3 sm:px-4 transition hover:bg-[rgb(var(--brand)/0.03)]">
                {item.image !== undefined && (
                  <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-[rgb(var(--ink)/0.06)]">
                    <FitImage src={item.image} sizes="80px" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 font-semibold leading-snug">{item.title}</p>
                  {item.subtitle && <p className="truncate text-xs text-muted">{item.subtitle}</p>}
                </div>
                {item.viewHref && (
                  <Link href={item.viewHref} target="_blank" className="btn-icon !hidden sm:!inline-grid" aria-label="দেখুন" title="দেখুন">
                    <Icon name="arrowRight" size={16} />
                  </Link>
                )}
                {item.editHref && (
                  <Link href={item.editHref} className="btn-icon" aria-label="সম্পাদনা" title="সম্পাদনা">
                    <Icon name="edit" size={16} />
                  </Link>
                )}
                {onDelete && (
                  <button type="button" onClick={() => remove(item)} disabled={busyId === item.id} className="btn-icon text-[rgb(var(--danger))] disabled:opacity-50" aria-label="মুছুন" title="মুছুন">
                    <Icon name="trash" size={16} />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ManageList;
