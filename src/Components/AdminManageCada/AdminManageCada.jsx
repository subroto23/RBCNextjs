"use client";
import isAdmin from "@/middleware/isAdmin";
import { useMemo, useState } from "react";
import { useGetAllDuesQuery } from "@/redux/services/dues/duesApi";
import { useGetAllCadaForAdminQuery } from "@/redux/services/monthcada/monthcadaSlice";
import PageHeader from "@/Components/ui/PageHeader";
import Skeleton from "@/Components/ui/Skeleton";
import EmptyState from "@/Components/ui/EmptyState";
import { bn, taka, toNumber, todayIso } from "@/Components/ui/format";
import { useGetAllEarnsQuery } from "@/redux/services/earns/earnsApi";
import { useGetAllSpendsQuery } from "@/redux/services/spends/spendsApi";
import DownloadTableImage from "@/Components/ui/DownloadTableImage";
import Icon from "@/Components/Icon/Icon";

const MONTHLY = 50;

// Short month names for the report image: "অক্টোবর ২০২৬" → "অক্টো ২০২৬"
const SHORT = { জানুয়ারি: "জানু", জানুয়ারী: "জানু", ফেব্রুয়ারি: "ফেব্রু", ফেব্রুয়ারী: "ফেব্রু", এপ্রিল: "এপ্রি", জুলাই: "জুলা", আগস্ট: "আগ", সেপ্টেম্বর: "সেপ্টে", অক্টোবর: "অক্টো", নভেম্বর: "নভে", ডিসেম্বর: "ডিসে" };
const shortMonth = (s = "") => String(s).replace(/^(\S+)/, (w) => SHORT[w] || w);
const shortRange = (m) => (m.prevMonthName === m.currMonthName ? shortMonth(m.currMonthName) : `${shortMonth(m.prevMonthName)} – ${shortMonth(m.currMonthName)}`);

const BN_MONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];

/** [year, month] of a stored date ("2026-11-05", Bangla digits or any Date string). */
const yearMonth = (value) => {
  const str = String(value ?? "").replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)).trim();
  const iso = str.match(/^(\d{4})-(\d{1,2})/);
  if (iso) return [Number(iso[1]), Number(iso[2])];
  const d = new Date(str);
  return Number.isNaN(d.getTime()) ? null : [d.getFullYear(), d.getMonth() + 1];
};
const dayOf = (value) => {
  const str = String(value ?? "").replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d));
  const iso = str.match(/^\d{4}-\d{1,2}-(\d{1,2})/);
  if (iso) return Number(iso[1]);
  const d = new Date(str);
  return Number.isNaN(d.getTime()) ? null : d.getDate();
};

/** The month before the current one, in Bangladesh time. */
const previousMonth = () => {
  const [y, m] = todayIso().split("-").map(Number);
  return m === 1 ? [y - 1, 12] : [y, m - 1];
};

const monthRange = (m) => (m.prevMonthName === m.currMonthName ? m.currMonthName : `${m.prevMonthName} — ${m.currMonthName}`);

// Restrained palette: white surfaces, one accent colour per list.
const THEMES = {
  violet: { bar: "bg-[#4f46e5]", chip: "bg-[#4f46e5]/10 text-[#4338ca] dark:text-[#a5b4fc]", ring: "border-t-[#4f46e5]" },
  amber: { bar: "bg-[#d97706]", chip: "bg-[#d97706]/10 text-[#b45309] dark:text-[#fbbf24]", ring: "border-t-[#d97706]" },
};

/** One list in a white card with a coloured top edge and a quiet header. */
const DueCard = ({ theme, icon, title, count, total, children, footer }) => {
  const t = THEMES[theme];
  return (
    <section className={`surface-card flex min-w-0 flex-col overflow-hidden border-t-4 ${t.ring}`}>
      <div className="flex items-center justify-between gap-3 border-b border-[rgb(var(--line))] px-4 py-3 sm:px-5 sm:py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${t.chip}`}>
            <Icon name={icon} size={20} />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-base font-bold">{title}</h2>
            <p className="text-xs text-muted">{bn(count)} জন বকেয়াদার</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-muted">মোট বকেয়া</p>
          <p className="text-lg font-bold tabular-nums text-[rgb(var(--danger))]">{taka(total)}</p>
        </div>
      </div>
      <div className="flex-1 overflow-x-auto">{children}</div>
      {footer}
    </section>
  );
};

// [accent bar, icon chip] per summary tile
const STAT_TILES = [
  ["bg-[#dc2626]", "bg-[#dc2626]/10 text-[#dc2626]", "wallet"],
  ["bg-[#4f46e5]", "bg-[#4f46e5]/10 text-[#4f46e5]", "calendar"],
  ["bg-[#d97706]", "bg-[#d97706]/10 text-[#d97706]", "ledger"],
  ["bg-[#059669]", "bg-[#059669]/10 text-[rgb(var(--success))]", "users"],
];

/** Phone view: one tight row per person — name, one detail line, amount. */
const MobileList = ({ items, accent }) => (
  <ul className="divide-y divide-[rgb(var(--line))] sm:hidden">
    {items.map((it) => (
      <li key={it.key} className="flex items-center gap-3 px-4 py-2.5">
        <span className="w-6 shrink-0 text-center text-xs tabular-nums text-muted">{it.idx}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.95rem] font-semibold leading-tight">{it.title}</p>
          {it.sub && <p className="mt-0.5 truncate text-xs text-muted">{it.sub}</p>}
        </div>
        <div className="shrink-0 text-right">
          {it.amount ? (
            <p className="font-bold tabular-nums text-[rgb(var(--danger))]">{it.amount}</p>
          ) : (
            <span className="chip chip-success">হালনাগাদ</span>
          )}
          {it.badge && <span className={`mt-0.5 inline-block rounded-full px-1.5 text-[11px] font-semibold ${accent}`}>{it.badge}</span>}
        </div>
      </li>
    ))}
  </ul>
);

/** Dues overview for admins: monthly subscription dues and other dues in one list. */
const AdminManageCada = () => {
  const { data, isLoading, isError } = useGetAllCadaForAdminQuery();
  const { data: allDues, isLoading: duesLoading, isError: duesError } = useGetAllDuesQuery();
  const [showPaid, setShowPaid] = useState(false);
  const { data: earnsData } = useGetAllEarnsQuery("");
  const { data: spendsData } = useGetAllSpendsQuery("");

  // Last month's income and spending (bank deposits are transfers, not spending).
  const finance = useMemo(() => {
    const [py, pm] = previousMonth();
    const inMonth = (v) => {
      const ym = yearMonth(v);
      return ym && ym[0] === py && ym[1] === pm;
    };
    const byDate = (key) => (a, b) => (dayOf(a[key]) || 0) - (dayOf(b[key]) || 0);
    const earns = (Array.isArray(earnsData) ? earnsData : []).filter((e) => inMonth(e.earnDate)).sort(byDate("earnDate"));
    const allSpends = (Array.isArray(spendsData) ? spendsData : []).filter((e) => inMonth(e.spendDate));
    const spends = allSpends.filter((e) => e.type !== "bank").sort(byDate("spendDate"));
    const bank = allSpends.filter((e) => e.type === "bank").reduce((t, e) => t + toNumber(e.spendValue), 0);
    const income = earns.reduce((t, e) => t + toNumber(e.earnValue), 0);
    const spent = spends.reduce((t, e) => t + toNumber(e.spendValue), 0);
    return { label: `${BN_MONTHS[pm - 1]} ${bn(py).replace(/,/g, "")}`, month: pm, earns, spends, income, spent, bank, net: income - spent, ready: Boolean(earnsData && spendsData) };
  }, [earnsData, spendsData]);
  const shortDate = (v) => {
    const d = dayOf(v);
    return d ? `${bn(d)} ${shortMonth(BN_MONTHS[finance.month - 1])}` : "—";
  };

  const members = useMemo(
    () => (Array.isArray(data) ? [...data].sort((a, b) => (b.monthCount || 0) - (a.monthCount || 0)) : []),
    [data],
  );
  const owing = useMemo(() => members.filter((m) => m.monthCount > 0), [members]);
  const shownMembers = showPaid ? members : owing;

  const dues = useMemo(
    () =>
      (Array.isArray(allDues?.payload) ? allDues.payload : [])
        .map((d) => ({ ...d, left: toNumber(d.fixedTk) - toNumber(d.paidTk) }))
        .filter((d) => d.left > 0)
        .sort((a, b) => b.left - a.left),
    [allDues],
  );

  const monthlyTotal = owing.reduce((s, m) => s + m.monthCount * MONTHLY, 0);
  const otherTotal = dues.reduce((s, d) => s + d.left, 0);
  const grandTotal = monthlyTotal + otherTotal;

  const download = (
    <DownloadTableImage
      title={`বকেয়ার তালিকা ও ${finance.label} মাসের আয়-ব্যয়`}
      subtitle={`সর্বমোট বকেয়া ${taka(grandTotal)}`}
      fileName="dues-list"
      layout="columns"
      sections={[
        {
          heading: "মাসিক চাঁদার বকেয়া",
          note: `${bn(owing.length)} জন · মোট ${taka(monthlyTotal)}`,
          columns: [
            { label: "ক্রম", width: 0.5 },
            { label: "নাম", width: 1.7 },
            { label: "বকেয়ার সময়কাল", width: 2.2 },
            { label: "মাস", width: 0.65, align: "right" },
            { label: "টাকা", width: 1.05, align: "right", color: "#c0392b" },
          ],
          rows: owing.map((m, i) => [bn(i + 1), m.name, shortRange(m), bn(m.monthCount), taka(m.monthCount * MONTHLY)]),
          totals: ["", "মোট", "", "", taka(monthlyTotal)],
          empty: "কোনো মাসিক চাঁদা বকেয়া নেই",
        },
        {
          heading: "অন্যান্য বকেয়া",
          note: `${bn(dues.length)} জন · মোট ${taka(otherTotal)}`,
          columns: [
            { label: "ক্রম", width: 0.55 },
            { label: "নাম", width: 2.1 },
            { label: "উৎস", width: 1.6 },
            { label: "বকেয়া", width: 1.4, align: "right", color: "#c0392b" },
          ],
          rows: dues.map((d, i) => [bn(i + 1), d.name, d.source || "—", taka(d.left)]),
          totals: ["", "মোট", "", taka(otherTotal)],
          empty: "অন্য কোনো বকেয়া নেই",
        },
        {
          heading: `${finance.label} — আয়`,
          note: `${bn(finance.earns.length)} টি এন্ট্রি`,
          banner: {
            title: `${finance.label} মাসের আয়-ব্যয়`,
            stats: [
              ["মোট আয়", taka(finance.income), "#047857"],
              ["মোট ব্যয়", taka(finance.spent), "#c0392b"],
              [finance.net >= 0 ? "উদ্বৃত্ত" : "ঘাটতি", taka(Math.abs(finance.net)), finance.net >= 0 ? "#1b2559" : "#c0392b"],
            ],
          },
          columns: [
            { label: "তারিখ", width: 0.9 },
            { label: "জমাদানকারী", width: 1.5 },
            { label: "বিবরণ", width: 1.9 },
            { label: "টাকা", width: 1.05, align: "right", color: "#047857" },
          ],
          rows: finance.earns.map((e) => [shortDate(e.earnDate), e.senderName || "—", e.earnDetails || "—", taka(toNumber(e.earnValue))]),
          totals: ["", "মোট আয়", "", taka(finance.income)],
          empty: "এই মাসে কোনো আয় নেই",
        },
        {
          heading: `${finance.label} — ব্যয়`,
          note: finance.bank ? `ব্যাংকে জমা ${taka(finance.bank)} (ব্যয় নয়)` : `${bn(finance.spends.length)} টি এন্ট্রি`,
          columns: [
            { label: "তারিখ", width: 0.9 },
            { label: "ব্যয়কারী", width: 1.5 },
            { label: "বিবরণ", width: 1.9 },
            { label: "টাকা", width: 1.05, align: "right", color: "#c0392b" },
          ],
          rows: finance.spends.map((e) => [shortDate(e.spendDate), e.spenderName || "—", e.spendDetails || "—", taka(toNumber(e.spendValue))]),
          totals: ["", "মোট ব্যয়", "", taka(finance.spent)],
          empty: "এই মাসে কোনো ব্যয় নেই",
        },
      ]}
    />
  );

  return (
    <div className="page-shell">
      <PageHeader
        title="বকেয়ার তালিকা"
        subtitle="ক্লাব সদস্যদের মাসিক চাঁদা এবং গ্রামবাসী ও ক্লাবের অন্যান্য বকেয়া — এক তালিকায়"
        actions={download}
      />

      <div className="mb-6 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {[
          ["সর্বমোট বকেয়া", taka(grandTotal)],
          ["মাসিক চাঁদা", taka(monthlyTotal)],
          ["অন্যান্য বকেয়া", taka(otherTotal)],
          ["মোট বকেয়াদার", `${bn(owing.length + dues.length)} জন`],
        ].map(([label, value], i) => (
          <div key={label} className="surface-card relative flex items-center gap-2.5 overflow-hidden p-3 sm:gap-3 sm:p-4">
            <span className={`absolute inset-y-0 left-0 w-1 ${STAT_TILES[i][0]}`} />
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl sm:h-11 sm:w-11 ${STAT_TILES[i][1]}`}>
              <Icon name={STAT_TILES[i][2]} size={20} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-muted">{label}</p>
              <p className={`mt-0.5 truncate text-lg font-bold tabular-nums sm:text-xl ${i === 0 ? "text-[rgb(var(--danger))]" : ""}`}>{value}</p>
            </div>
          </div>
        ))}
      </div>

      {finance.ready && (
        <div className="surface-card mb-6 flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#059669]/10 text-[rgb(var(--success))]">
              <Icon name="coins" size={18} />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted">গত মাসের হিসাব (ছবিতেও থাকবে)</p>
              <p className="truncate font-bold">{finance.label}</p>
            </div>
          </div>
          <div className="ml-auto grid grid-cols-3 gap-4 text-right sm:gap-8">
            <div>
              <p className="text-xs text-muted">আয় ({bn(finance.earns.length)})</p>
              <p className="font-bold tabular-nums text-[rgb(var(--success))]">{taka(finance.income)}</p>
            </div>
            <div>
              <p className="text-xs text-muted">ব্যয় ({bn(finance.spends.length)})</p>
              <p className="font-bold tabular-nums text-[rgb(var(--danger))]">{taka(finance.spent)}</p>
            </div>
            <div>
              <p className="text-xs text-muted">{finance.net >= 0 ? "উদ্বৃত্ত" : "ঘাটতি"}</p>
              <p className="font-bold tabular-nums">{taka(Math.abs(finance.net))}</p>
            </div>
          </div>
        </div>
      )}

      {isLoading || duesLoading ? (
        <Skeleton rows={8} />
      ) : (
        <div className="grid items-start gap-6 xl:grid-cols-2">
          {/* 1. Monthly subscription dues */}
          <DueCard
            theme="violet"
            icon="calendar"
            title="১. মাসিক চাঁদার বকেয়া"
            count={owing.length}
            total={monthlyTotal}
            footer={
              members.length > owing.length && (
                <label className="!m-0 flex cursor-pointer items-center gap-2 border-t border-[rgb(var(--line))] px-5 py-3 text-sm text-muted">
                  <input type="checkbox" checked={showPaid} onChange={(e) => setShowPaid(e.target.checked)} className="h-4 w-4 accent-[#4f46e5]" />
                  হালনাগাদ সদস্যদেরও দেখান ({bn(members.length - owing.length)} জন)
                </label>
              )
            }
          >
            {isError ? (
              <EmptyState title="মাসিক চাঁদার তথ্য লোড করা যায়নি" />
            ) : !shownMembers.length ? (
              <EmptyState title="কোনো মাসিক চাঁদা বকেয়া নেই" />
            ) : (
              <>
              <MobileList
                accent={THEMES.violet.chip}
                items={shownMembers.map((m, i) => ({
                  key: m._id,
                  idx: bn(i + 1),
                  title: m.name,
                  sub: m.monthCount > 0 ? monthRange(m) : "",
                  amount: m.monthCount > 0 ? taka(m.monthCount * MONTHLY) : "",
                  badge: m.monthCount > 0 ? `${bn(m.monthCount)} মাস` : "",
                }))}
              />
              <table className="table-rbc hidden sm:table">
                <thead>
                  <tr>
                    <th className="fit">ক্রম</th>
                    <th>নাম</th>
                    <th>বকেয়া মাস</th>
                    <th className="num">টাকা</th>
                  </tr>
                </thead>
                <tbody>
                  {shownMembers.map((m, i) => (
                    <tr key={m._id}>
                      <td data-label="ক্রম" className="fit text-muted">{bn(i + 1)}</td>
                      <td data-label="নাম" className="font-semibold">{m.name}</td>
                      <td data-label="বকেয়া মাস" className="text-muted">
                        {m.monthCount > 0 ? (
                          <span className="inline-flex items-center gap-2">
                            <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${THEMES.violet.soft}`}>{bn(m.monthCount)} মাস</span>
                            <span className="text-xs">{monthRange(m)}</span>
                          </span>
                        ) : (
                          <span className="chip chip-success">হালনাগাদ</span>
                        )}
                      </td>
                      <td data-label="টাকা" className="num font-semibold text-[rgb(var(--danger))]">{m.monthCount > 0 ? taka(m.monthCount * MONTHLY) : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </>
            )}
          </DueCard>

          {/* 2. Other dues */}
          <DueCard theme="amber" icon="ledger" title="২. অন্যান্য বকেয়া" count={dues.length} total={otherTotal}>
            {duesError ? (
              <EmptyState title="অন্যান্য বকেয়ার তথ্য লোড করা যায়নি" />
            ) : !dues.length ? (
              <EmptyState title="অন্য কোনো বকেয়া নেই" />
            ) : (
              <>
              <MobileList
                accent={THEMES.amber.chip}
                items={dues.map((d, i) => ({ key: d._id, idx: bn(i + 1), title: d.name, sub: d.source || "", amount: taka(d.left) }))}
              />
              <table className="table-rbc hidden sm:table">
                <thead>
                  <tr>
                    <th className="fit">ক্রম</th>
                    <th>নাম ও উৎস</th>
                    <th className="num">মোট</th>
                    <th className="num">বকেয়া</th>
                  </tr>
                </thead>
                <tbody>
                  {dues.map((d, i) => (
                    <tr key={d._id}>
                      <td data-label="ক্রম" className="fit text-muted">{bn(i + 1)}</td>
                      <td data-label="নাম" className="whitespace-normal">
                        <span className="block font-semibold">{d.name}</span>
                        {d.source && <span className="block text-xs text-muted">{d.source}</span>}
                      </td>
                      <td data-label="মোট" className="num text-muted">{taka(toNumber(d.fixedTk))}</td>
                      <td data-label="বকেয়া" className="num">
                        <span className={`rounded-full px-2 py-0.5 text-sm font-bold ${THEMES.amber.soft}`}>{taka(d.left)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </>
            )}
          </DueCard>
        </div>
      )}
    </div>
  );
};

// Every member's dues: admins only (same as the menu).
export default isAdmin(AdminManageCada);
