const ADMIN = ["admin"];
const MANAGERS = ["admin", "moderator"];
const RBC_ADMIN = ["admin", "rbc"];
const CONTRIBUTORS = ["admin", "moderator", "rbc", "villagers"];

/**
 * Sidebar. Each hub opens a page with tabs (see hubs.js), so related tools
 * share one menu entry. `roles` limits who sees an item (null = everyone
 * signed in); a hub is shown when the role can use at least one of its tabs.
 * The server checks the same permissions; this only hides links.
 */
export const DASHBOARD_NAV = [
  {
    title: "ব্যক্তিগত",
    items: [
      { href: "/dashboard", label: "ড্যাশবোর্ড", icon: "grid", exact: true },
      { href: "/dashboard/profile", label: "প্রোফাইল", icon: "user" },
    ],
  },
  {
    title: "হিসাব",
    items: [
      { href: "/dashboard/finance", also: ["create-earn", "create-spend", "pujaparbon"], label: "আয়-ব্যয়", icon: "coins", roles: RBC_ADMIN, hint: "আয়, ব্যয় ও পূজার হিসাব" },
      { href: "/dashboard/dues-center", also: ["usercada", "admin-month-cada-show", "dues-update", "dues", "monthcada"], label: "বকেয়া ও চাঁদা", icon: "wallet", roles: RBC_ADMIN, hint: "মাসিক চাঁদা, বকেয়া ও লেনদেন" },
      { href: "/dashboard/pronami", also: ["addcada", "useralllcada"], label: "পূজার প্রণামী", icon: "lamp", roles: MANAGERS, hint: "প্রণামীর তালিকা ও জমা" },
      { href: "/api/v1/pdv-csv-generate/pdf", label: "হিসাব ডাউনলোড (PDF)", icon: "download", roles: ADMIN, download: "rbc-accounts.pdf" },
    ],
  },
  {
    title: "তথ্য",
    items: [
      { href: "/dashboard/content", also: ["postcreate", "usersposts", "addevent", "userevents", "addmarquee", "titleupdate"], label: "সংবাদ ও উৎসব", icon: "pen", roles: CONTRIBUTORS, hint: "পোস্ট, উৎসব ও টাইটেল" },
    ],
  },
  {
    title: "অ্যাডমিন",
    items: [
      { href: "/dashboard/members", also: ["manageusers", "village-people", "send-email"], label: "সদস্য ও যোগাযোগ", icon: "users", roles: ADMIN, hint: "ইউজার, গ্রামবাসী, ই-মেইল" },
      { href: "/dashboard/tools", also: ["others-url"], label: "অন্যান্য টুলস", icon: "pen", roles: ADMIN, hint: "নোটিশ, টাকার রশিদ, সংরক্ষিত ডকুমেন্ট" },
      { href: "/dashboard/settings", also: ["add-banner", "google-meet"], label: "সাইট সেটিংস", icon: "image", roles: ADMIN, hint: "ব্যানার ও গুগল মিট" },
    ],
  },
];

/** Is this sidebar item the current page (its hub, or one of the older single-page routes)? */
export const isNavActive = (item, pathname) => {
  if (item.external || item.download) return false;
  if (item.exact) return pathname === item.href;
  if (pathname === item.href || pathname.startsWith(`${item.href}/`)) return true;
  return (item.also || []).some((seg) => pathname === `/dashboard/${seg}` || pathname.startsWith(`/dashboard/${seg}/`));
};

export const ROLE_LABELS = {
  admin: "অ্যাডমিন",
  moderator: "মডারেটর",
  rbc: "ক্লাব সদস্য",
  villagers: "গ্রামবাসী",
  user: "সাধারণ সদস্য",
};
