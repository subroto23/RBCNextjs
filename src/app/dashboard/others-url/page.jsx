import PageHeader from "@/Components/ui/PageHeader";
import Icon from "@/Components/Icon/Icon";

const LINKS = [
  { href: "https://subroto23.github.io/rbcpayslip/", title: "টাকার রশিদ (পুরনো)", text: "আগের পে-স্লিপ তৈরির টুল" },
  { href: "https://subroto23.github.io/rbcnotice/", title: "ক্লাবের প্যাড (পুরনো)", text: "সভাপতি ও সাধারণ সম্পাদকের নোটিশ" },
  { href: "https://subroto23.github.io/Subroto-Notice/", title: "প্রচার সম্পাদকের নোটিশ (পুরনো)", text: "সুব্রত দাসের নোটিশ প্যাড" },
];

/** The earlier standalone tools, opened on their own sites. */
const OthersUrl = () => (
  <div className="page-shell">
    <PageHeader title="পুরনো টুলস" subtitle="আগের সংস্করণগুলো আলাদা ওয়েবসাইটে খুলবে। নতুন সংস্করণ এই পেজের ট্যাবেই রয়েছে।" />
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {LINKS.map((l) => (
        <li key={l.href}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" className="news-card group flex h-full items-center gap-4 p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[rgb(var(--brand)/0.1)] text-[rgb(var(--brand))]">
              <Icon name="link" size={20} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="card-title block">{l.title}</span>
              <span className="block text-sm text-muted">{l.text}</span>
            </span>
            <Icon name="arrowRight" size={16} className="text-muted transition group-hover:translate-x-0.5" />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default OthersUrl;
