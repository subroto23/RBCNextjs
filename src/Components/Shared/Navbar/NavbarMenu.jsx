import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import Link from "next/link";
import { useContext } from "react";

const NavbarMenu = () => {
  const { logger, user } = useContext(AuthContext);
  return (
    <div className="px-2 md:px-0 py-3 space-y-2 md:space-y-0 md:space-x-2 font-medium text-gray-200  flex md:flex-row flex-col">
      <Link
        href="/"
        className="block md:inline-block px-3 py-2 rounded-md hover:text-white hover:bg-gray-700 focus:outline-none focus:text-white focus:bg-gray-700"
      >
        হোম
      </Link>
      <Link
        href="/posts/all"
        className="block md:inline-block px-3 py-2 rounded-md hover:text-white hover:bg-gray-700 focus:outline-none focus:text-white focus:bg-gray-700"
      >
        পোস্টসমূহ
      </Link>
      <Link
        href="/signup"
        className="block md:inline-block px-3 py-2 rounded-md hover:text-white hover:bg-gray-700 focus:outline-none focus:text-white focus:bg-gray-700"
      >
        রেজিস্টেশন
      </Link>
      {logger && (
        <>
          <Link
            href="/cada-views"
            className="block md:inline-block px-3 py-2 rounded-md hover:text-white hover:bg-gray-700 focus:outline-none focus:text-white focus:bg-gray-700"
          >
            পূজার প্রণামী
          </Link>
          <Link
            href="/due/views"
            className="block md:inline-block px-3 py-2 rounded-md hover:text-white hover:bg-gray-700 focus:outline-none focus:text-white focus:bg-gray-700"
          >
            বকেয়া
          </Link>
        </>
      )}
      {logger && user && user.isJurnalist && (
        <Link
          href="/admin"
          className="block md:inline-block px-3 py-2 rounded-md hover:text-white hover:bg-gray-700 focus:outline-none focus:text-white focus:bg-gray-700"
        >
          এডমিন
        </Link>
      )}
    </div>
  );
};

export default NavbarMenu;
