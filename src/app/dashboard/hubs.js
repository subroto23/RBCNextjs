"use client";
import dynamic from "next/dynamic";
import PageSkeleton from "@/Components/ui/PageSkeleton";

const ADMIN = ["admin"];
const MANAGERS = ["admin", "moderator"];
const MEMBERS = ["admin", "moderator", "rbc"];
const RBC_ADMIN = ["admin", "rbc"]; // income / expense lists, as in the original menu
const RBC_ONLY = ["rbc"]; // a member's own monthly subscription, as in the original menu
const CONTRIBUTORS = ["admin", "moderator", "rbc", "villagers"];

// Each tab's code is loaded only when the tab is opened.
const lazy = (loader) => dynamic(loader, { ssr: false, loading: () => <PageSkeleton /> });

/**
 * Dashboard hubs: related pages grouped behind tabs.
 * The old single-page routes still work; each one points to its tab here.
 * `roles` hides a tab from roles that may not use it (the server checks too).
 */
export const HUBS = {
  finance: {
    title: "আয়-ব্যয়",
    icon: "coins",
    tabs: [
      { key: "earns", label: "আয়ের তালিকা", icon: "up", roles: RBC_ADMIN, Component: lazy(() => import("@/Components/Table/EarnTableClub")) },
      { key: "spends", label: "ব্যয়ের তালিকা", icon: "down", roles: RBC_ADMIN, Component: lazy(() => import("@/Components/Table/SpendTableClub")) },
      { key: "add-earn", label: "আয় যোগ", icon: "plus", roles: ADMIN, Component: lazy(() => import("@/Components/Form/EarnMoneyForm")) },
      { key: "add-spend", label: "ব্যয় যোগ", icon: "plus", roles: ADMIN, Component: lazy(() => import("@/Components/Form/SpendForm")) },
      { key: "puja", label: "পূজার হিসাব যোগ", icon: "lamp", roles: ADMIN, Component: lazy(() => import("@/Components/Form/PujaParbonForm")) },
    ],
  },
  dues: {
    title: "বকেয়া ও চাঁদা",
    icon: "wallet",
    tabs: [
      { key: "overview", label: "বকেয়ার তালিকা", icon: "list", roles: ADMIN, Component: lazy(() => import("@/Components/AdminManageCada/AdminManageCada")) },
      { key: "my", label: "আমার মাসিক চাঁদা", icon: "user", roles: RBC_ONLY, Component: lazy(() => import("@/Components/userMonthCada/userMonthCada")) },
      { key: "ledger", label: "বকেয়া ও লেনদেন", icon: "ledger", roles: ADMIN, Component: lazy(() => import("@/app/dashboard/dues-update/page")) },
      { key: "new", label: "নতুন বকেয়া", icon: "plus", roles: ADMIN, Component: lazy(() => import("@/Components/Form/AddDuesForm")) },
      { key: "monthly", label: "মাসিক চাঁদা জমা", icon: "calendar", roles: ADMIN, Component: lazy(() => import("@/Components/Form/MonthCadaForm")) },
    ],
  },
  pronami: {
    title: "পূজার প্রণামী",
    icon: "lamp",
    tabs: [
      { key: "list", label: "প্রণামী ও জমা", icon: "coins", roles: MANAGERS, Component: lazy(() => import("@/Components/UserCadaShow/UserCadaShow")) },
      { key: "new", label: "প্রণামী যোগ", icon: "plus", roles: MANAGERS, Component: lazy(() => import("@/Components/Form/AddPujaCadaForm")) },
    ],
  },
  content: {
    title: "সংবাদ ও উৎসব",
    icon: "pen",
    tabs: [
      { key: "posts", label: "পোস্টসমূহ", icon: "list", roles: CONTRIBUTORS, Component: lazy(() => import("@/Components/UserAllPosts/UserAllPosts")) },
      { key: "new-post", label: "নতুন পোস্ট", icon: "pen", roles: CONTRIBUTORS, Component: lazy(() => import("@/Components/Form/PostDataForm")) },
      { key: "events", label: "উৎসব সমূহ", icon: "calendar", roles: CONTRIBUTORS, Component: lazy(() => import("@/Components/UserAllEventPage/UserAllEventPage")) },
      { key: "new-event", label: "নতুন উৎসব", icon: "plus", roles: CONTRIBUTORS, Component: lazy(() => import("@/Components/Form/AddEventForm")) },
      { key: "titles", label: "টাইটেল", icon: "list", roles: ADMIN, Component: lazy(() => import("@/Components/UserMarquee/UserMarqueeShow")) },
      { key: "new-title", label: "নতুন টাইটেল", icon: "plus", roles: ADMIN, Component: lazy(() => import("@/Components/Form/AddMarquee")) },
    ],
  },
  members: {
    title: "সদস্য ও যোগাযোগ",
    icon: "users",
    tabs: [
      { key: "users", label: "ব্যবহারকারী", icon: "shield", roles: ADMIN, Component: lazy(() => import("@/Components/ManageUsers/ManageUsers")) },
      { key: "villagers", label: "গ্রামবাসী", icon: "users", roles: ADMIN, Component: lazy(() => import("@/app/dashboard/village-people/page")) },
      { key: "messages", label: "ই-মেইল ও নোটিফিকেশন", icon: "mail", roles: ADMIN, Component: lazy(() => import("@/Components/Messaging/MessagingCenter")) },
    ],
  },
  tools: {
    title: "অন্যান্য টুলস",
    icon: "pen",
    tabs: [
      { key: "notice", label: "নোটিশ ও প্যাড", icon: "pen", roles: ADMIN, Component: lazy(() => import("@/Components/tools/NoticeTool")) },
      { key: "payslip", label: "টাকার রশিদ", icon: "wallet", roles: ADMIN, Component: lazy(() => import("@/Components/tools/PayslipTool")) },
      { key: "history", label: "সংরক্ষিত ডকুমেন্ট", icon: "history", roles: ADMIN, Component: lazy(() => import("@/Components/tools/DocumentHistory")) },
      { key: "links", label: "পুরনো টুলস", icon: "link", roles: ADMIN, Component: lazy(() => import("@/app/dashboard/others-url/page")) },
    ],
  },
  settings: {
    title: "সাইট সেটিংস",
    icon: "image",
    tabs: [
      { key: "banners", label: "ব্যানার", icon: "image", roles: ADMIN, Component: lazy(() => import("@/Components/BannerForm/BannerManager")) },
      { key: "meet", label: "গুগল মিট", icon: "video", roles: ADMIN, Component: lazy(() => import("@/app/dashboard/google-meet/page")) },
    ],
  },
};
