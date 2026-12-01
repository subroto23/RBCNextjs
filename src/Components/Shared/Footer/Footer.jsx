import { SITE } from "@/config/site";
import Link from "next/link";
import Image from "next/image";
import Icon from "@/Components/Icon/Icon";
import AppBadge from "@/Components/ui/AppBadge";


const LINKS = [
  { href: "/posts/all", label: "সকল সংবাদ" },
  { href: "/upcomming", label: "উৎসবের তালিকা" },
  { href: "/signup", label: "রেজিস্ট্রেশন" },
  { href: "/login", label: "লগইন" },
  { href: "/dashboard", label: "ড্যাশবোর্ড" },
];

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer mt-16 pb-12 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <Image src="/Logo.jpg" alt="" width={48} height={48} className="h-12 w-12 rounded-lg object-contain bg-white ring-2 ring-white/30" />
            <div>
              <p className="text-xl font-bold text-white">রূপসী বাংলা ক্লাব</p>
              <p className="text-xs text-white/60">একটি সামাজিক উন্নয়নমূলক সংগঠন · প্রতিষ্ঠা ২০১৫</p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed">
            সমাজের অসচ্ছল, হতদরিদ্র, চিকিৎসা বঞ্চিত এবং দরিদ্র মেধাবী শিক্ষার্থীদের পাশে দাঁড়ানোর লক্ষ্য নিয়ে কাদিরদী গ্রামে আমাদের পথচলা।
          </p>
          <AppBadge className="mt-5" />
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold text-[#f5c35a]">দ্রুত লিংক</p>
          <ul className="grid grid-cols-2 gap-2 text-sm lg:grid-cols-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold text-[#f5c35a]">যোগাযোগ</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Icon name="pin" size={16} className="mt-0.5 shrink-0" /> কাদিরদী, বোয়ালমারী, ফরিদপুর
            </li>
            <li>
              <a href="mailto:rupashi.bangla.club@gmail.com" className="flex items-center gap-2 break-all hover:text-white">
                <Icon name="mail" size={16} className="shrink-0" /> rupashi.bangla.club@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+8801521409155" className="flex items-center gap-2 hover:text-white">
                <Icon name="phone" size={16} className="shrink-0" /> +৮৮ ০১৫২১ ৪০৯১৫৫
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 sm:px-6 py-5 text-center text-xs text-white/60">© {year} রূপসী বাংলা ক্লাব — সর্বস্বত্ব সংরক্ষিত</p>
      </div>
    </footer>
  );
};

export default Footer;
