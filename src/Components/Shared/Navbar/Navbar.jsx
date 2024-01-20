"use client";
import { useContext, useState } from "react";
import Menu from "./NavbarMenu";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { Button } from "@mui/material";
import GLogOut from "./GLogout";
const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [stickyClass, setStickyClass] = useState("");
  const { user, loading, imageUrl } = useContext(AuthContext);

  useEffect(() => {
    window.addEventListener("scroll", stickNavbar);
    return () => window.removeEventListener("scroll", stickNavbar);
  }, []);
  const stickNavbar = () => {
    if (window !== undefined) {
      let windowHeight = window.scrollY;
      // window height changed for the demo
      windowHeight > 100
        ? setStickyClass(
            `fixed top-0 transition duration-700 ease-out md:ease-in`
          )
        : setStickyClass("");
    }
  };
  return (
    <>
      <nav className={`bg-primary z-50 text-gray-200 w-full ${stickyClass}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 border-b border-solid border-slate-600">
          <div className="flex-shrink-0 font-bold tracking-wider">
            <div className="flex flex-shrink-0 items-center">
              <Link href="/">
                <Image
                  className="h-8 w-auto ring-offset-rbcPrimary contrast-200 hover:bg-dark hover:mix-blend-darken  bg-blend-overlay"
                  src="https://cdn.freebiesupply.com/logos/thumbs/1x/red-radio-integridad-min-logo.png"
                  width="150"
                  height="150"
                  alt="Logo"
                />
              </Link>
            </div>
          </div>
          <div className="hidden md:block ">
            <Menu />
          </div>
          {/* Avater Section */}
          {user ? (
            loading ? (
              <span className="loading loading-spinner text-warning"></span>
            ) : (
              <>
                <div className="dropdown dropdown-end z-50">
                  <button onClick={() => setShowProfile(!showProfile)}>
                    <label
                      tabIndex={0}
                      className="btn btn-ghost btn-circle avatar"
                    >
                      <div className="w-10 rounded-full">
                        {loading ? (
                          <span className="loading loading-spinner text-error"></span>
                        ) : (
                          <Image
                            alt="Profile Photo"
                            src={
                              imageUrl
                                ? imageUrl
                                : "https://img.freepik.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg"
                            }
                            className="rounded-full"
                            width="100"
                            height="100"
                            loading="lazy"
                            blurDataURL="https://cdn.freebiesupply.com/logos/thumbs/1x/red-radio-integridad-min-logo.png"
                          />
                        )}
                      </div>
                    </label>
                  </button>
                  {showProfile && (
                    <ul className="mt-2 md:w-60 w-32 z-10 shadow menu menu-sm dropdown-content bg-primary rounded-md transition duration-150 ease-in-out">
                      <li className="hover:text-white text-sm hover:bg-gray-700 focus:outline-none focus:bg-gray-700 focus:text-white">
                        <Link href="/profile">প্রফাইল</Link>
                      </li>
                      <li className="hover:text-white text-sm hover:bg-gray-700 focus:outline-none focus:bg-gray-700 focus:text-white">
                        <Link
                          href="/festive"
                          className="block md:inline-block px-3 py-2 rounded-md hover:text-white hover:bg-gray-700 focus:outline-none focus:text-white focus:bg-gray-700"
                        >
                          উৎসব সংযুক্ত করুন
                        </Link>
                      </li>
                      <li className="hover:text-white text-sm hover:bg-gray-700 focus:outline-none focus:bg-gray-700 focus:text-white">
                        <Button>
                          <GLogOut />
                        </Button>
                      </li>
                    </ul>
                  )}
                </div>
              </>
            )
          ) : (
            <>
              <Link
                href="/login"
                className="block md:inline-block px-3 py-2 rounded-md hover:text-white hover:bg-gray-700 focus:outline-none focus:text-white focus:bg-gray-700"
              >
                লগইন করুন
              </Link>
            </>
          )}

          <div className="md:hidden">
            <button
              type="button"
              className="text-white items-center justify-center p-2 rounded-md  hover:text-white hover:bg-gray-700 focus:outline-none focus:bg-gray-700 focus:text-white transition duration-150 ease-in-out"
              onClick={() => setShowMobileMenu(!showMobileMenu)}

            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>
          </div>
        </div>
        <div className="md:hidden" >{showMobileMenu && <Menu />}</div>
      </nav>
    </>
  );
};

export default Navbar;
