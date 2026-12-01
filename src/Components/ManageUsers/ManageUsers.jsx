"use client";
import { useMemo, useState } from "react";
import { useDeleteAuthUserMutation, useGetAllUsersQuery, useUpdateRoleUserMutation } from "@/redux/services/authUser/authUserSlice";
import isAdmin from "@/middleware/isAdmin";
import PageHeader from "@/Components/ui/PageHeader";
import Skeleton from "@/Components/ui/Skeleton";
import EmptyState from "@/Components/ui/EmptyState";
import Icon from "@/Components/Icon/Icon";
import { bn } from "@/Components/ui/format";
import { confirmAction, notifyError, notifySuccess } from "@/Components/ui/feedback";
import { ROLE_LABELS } from "@/app/dashboard/navigation";

const ROLES = ["user", "villagers", "rbc", "moderator", "admin"];
const ROLE_CHIP = { admin: "chip-danger", moderator: "chip-accent", rbc: "chip-brand", villagers: "chip-success", user: "chip-muted" };

const ManageUser = () => {
  const { data, isLoading, isError } = useGetAllUsersQuery();
  const [updateUser] = useUpdateRoleUserMutation();
  const [deleteUser] = useDeleteAuthUserMutation();
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [busy, setBusy] = useState(null);

  const users = useMemo(() => (Array.isArray(data) ? data : []), [data]);
  const counts = useMemo(() => users.reduce((c, u) => ({ ...c, [u.role || "user"]: (c[u.role || "user"] || 0) + 1 }), {}), [users]);
  const q = query.trim().toLowerCase();
  const shown = users.filter((u) => (roleFilter === "all" || (u.role || "user") === roleFilter) && (!q || `${u.name} ${u.email}`.toLowerCase().includes(q)));

  const changeRole = async (u, role) => {
    if (role === u.role) return;
    const ok = await confirmAction({ title: "রোল পরিবর্তন করবেন?", text: `${u.name || u.email} → ${ROLE_LABELS[role]}`, confirmText: "হ্যাঁ, পরিবর্তন করুন", danger: role === "admin" });
    if (!ok) return;
    setBusy(u._id);
    try {
      await updateUser({ id: u._id, role }).unwrap();
      notifySuccess("রোল পরিবর্তন হয়েছে");
    } catch (err) {
      notifyError(err);
    } finally {
      setBusy(null);
    }
  };

  const remove = async (u) => {
    const ok = await confirmAction({ title: "ব্যবহারকারী মুছবেন?", text: `${u.name || u.email} স্থায়ীভাবে মুছে যাবে।`, confirmText: "হ্যাঁ, মুছুন" });
    if (!ok) return;
    setBusy(u._id);
    try {
      await deleteUser(u._id).unwrap();
      notifySuccess("ব্যবহারকারী মুছে ফেলা হয়েছে");
    } catch (err) {
      notifyError(err);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader title="ম্যানেজ ইউজার" subtitle={`মোট ${bn(users.length)} জন ব্যবহারকারী`} />

      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative !my-0 block lg:w-72">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <Icon name="search" size={16} />
          </span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="নাম বা ই-মেইল দিয়ে খুঁজুন" className="input-rbc pl-10" />
        </label>
        <div role="tablist" className="tabs-rbc">
          {["all", ...ROLES].map((r) => (
            <button key={r} type="button" role="tab" aria-selected={roleFilter === r} onClick={() => setRoleFilter(r)} className="tab-rbc">
              {r === "all" ? "সবাই" : ROLE_LABELS[r]}
              <span className="chip chip-muted !px-1.5 !py-0">{bn(r === "all" ? users.length : counts[r] || 0)}</span>
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <Skeleton rows={8} />
      ) : isError ? (
        <EmptyState title="ব্যবহারকারীর তালিকা লোড করা যায়নি" />
      ) : !shown.length ? (
        <EmptyState title="কাউকে পাওয়া যায়নি" />
      ) : (
        <ul className="surface-card divide-y divide-[rgb(var(--line))] overflow-hidden">
          {shown.map((u) => (
            <li key={u._id} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[rgb(var(--brand)/0.1)] font-bold text-[rgb(var(--brand))]">
                {(u.name || u.email || "?").slice(0, 1).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{u.name || "নামহীন"}</p>
                <p className="truncate text-xs text-muted">{u.email}</p>
              </div>
              <span className={`chip ${ROLE_CHIP[u.role] || "chip-muted"} hidden sm:inline-flex`}>{ROLE_LABELS[u.role] || u.role}</span>
              <select
                value={u.role || "user"}
                disabled={busy === u._id}
                onChange={(e) => changeRole(u, e.target.value)}
                className="input-rbc !w-auto !py-2 text-sm"
                aria-label="রোল পরিবর্তন"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {ROLE_LABELS[r]}
                  </option>
                ))}
              </select>
              <button type="button" onClick={() => remove(u)} disabled={busy === u._id} className="btn-icon text-[rgb(var(--danger))]" aria-label="মুছুন">
                <Icon name="trash" size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default isAdmin(ManageUser);
