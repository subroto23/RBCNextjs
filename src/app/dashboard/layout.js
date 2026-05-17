"use client";
import { IoMdArrowRoundBack } from "react-icons/io";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import LoadingSpenieer from "@/Components/LoadingSpeiner/Loading";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";
import axios from "axios";

const UserDashboard = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const { data, isLoading } = useGetSingleUserQuery();
  if (isLoading) {
    return (
      <>
        <DateTimeHtml />
        <Navbar />
        <div className="flex justify-center items-center h-[100vh]">
          <div
            aria-label="Loading..."
            role="status"
            className="flex items-center space-x-2"
          >
            <svg
              className="h-20 w-20 animate-spin stroke-gray-500"
              viewBox="0 0 256 256"
            >
              <line
                x1="128"
                y1="32"
                x2="128"
                y2="64"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="195.9"
                y1="60.1"
                x2="173.3"
                y2="82.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="224"
                y1="128"
                x2="192"
                y2="128"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="195.9"
                y1="195.9"
                x2="173.3"
                y2="173.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="128"
                y1="224"
                x2="128"
                y2="192"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="60.1"
                y1="195.9"
                x2="82.7"
                y2="173.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="32"
                y1="128"
                x2="64"
                y2="128"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="60.1"
                y1="60.1"
                x2="82.7"
                y2="82.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
            </svg>
            <span className="text-xl font-medium text-gray-500">
              অপেক্ষা করুন্‌...
            </span>
          </div>
        </div>
      </>
    );
  }
  return (
    <div className=" h-fit  md:pr-4">
      <div className="flex md:flex-row flex-col gap-x-3">
        <div className="md:w-1/4 w-full pb-6">
          <div className="border-r shadow-lg bg-[#071e34] bg-gradient-to-b via-blue-800 from-violet-600 to-violet-700 backdrop-blur-2xl  h-full">
            <div className="flex-col min-h-screen px-2  flex flex-wrap items-center justify-between w-full mx-auto overflow-y-auto overflow-x-hidden">
              <div className="flex h-auto text-white flex-col  opacity-100 relative mt-4 overflow-y-auto overflow-x-hidden  items-center flex-1 rounded w-full">
                <Image
                  src={user?.photoURL}
                  alt="Profile"
                  className="rounded-full w-36 h-36 mt-8 border-4 mb-6"
                  width={720}
                  height={720}
                />
                <div className="md:flex-col md:min-w-full flex flex-col md:justify-center md:items-center list-none mb-6">
                  <hr className="my-4 md:min-w-full" />
                  <h6 className="md:min-w-full text-blueGray-500 text-xs uppercase font-bold block pt-1 pb-2 no-underline md:pl-6">
                    ব্যাক্তিগত তথ্য
                  </h6>
                  <ul className="text-md my-4 px-4 space-y-3">
                    <li>
                      <Link
                        href="/dashboard/profile"
                        className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                      >
                        প্রোফাইল
                      </Link>
                    </li>

                    {!loading &&
                    !isLoading &&
                    user?.email &&
                    data &&
                    data?.email &&
                    data?.role == "admin" ? (
                      <>
                        <li>
                          <Link
                            href="/dashboard/manageusers"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            ম্যানেজ ইউজার
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/dashboard/send-email"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            ইমেইল করুন
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/dashboard/add-banner"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            ব্যানার সংযোগ
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/dashboard/others-url"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            অন্যান্য লিংক
                          </Link>
                        </li>
                      </>
                    ) : null}
                  </ul>
                  {!loading &&
                  !isLoading &&
                  user?.email &&
                  data &&
                  data?.email &&
                  data?.role !== "user" ? (
                    <>
                      <hr className="my-4 md:min-w-full" />
                      <h6 className="md:min-w-full text-blueGray-500 text-xs uppercase font-bold block pt-1 pb-2 no-underline md:pl-6">
                        তথ্য কেন্দ্র
                      </h6>
                      {/* className="text-xs uppercase py-3 font-bold block text-blueGray-800 hover:text-blueGray-500" */}
                      <ul className="text-md my-4 px-4 space-y-3">
                        {!loading &&
                        !isLoading &&
                        user?.email &&
                        data &&
                        data?.email &&
                        data?.role === "admin" ? (
                          <>
                            <li>
                              <Link
                                href="/dashboard/monthcada"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                মাসিক চাঁদা তৈরির ফর্ম
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/dashboard/admin-month-cada-show"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                বিভিন্ন বকেয়া সমূহ
                              </Link>
                            </li>
                          </>
                        ) : null}
                        {!loading &&
                        !isLoading &&
                        user?.email &&
                        data &&
                        data?.email &&
                        data?.role === "rbc" ? (
                          <>
                            <li>
                              <Link
                                href="/dashboard/usercada"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                মাসিক চাঁদা
                              </Link>
                            </li>
                          </>
                        ) : null}
                        <li>
                          <Link
                            href="/dashboard/postcreate"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            পোস্ট সংযুক্ত করুন
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/dashboard/usersposts"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            পোস্টসমূহ
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/dashboard/addevent"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            উৎসব সংযুক্ত করুন
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/dashboard/userevents"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            উৎসব সমূহ
                          </Link>
                        </li>
                        {(!loading &&
                          !isLoading &&
                          user?.email &&
                          data &&
                          data?.email &&
                          data?.role === "moderator") ||
                        (!loading &&
                          !isLoading &&
                          user?.email &&
                          data &&
                          data?.email &&
                          data?.role === "admin") ? (
                          <>
                            <li>
                              <Link
                                href="/dashboard/addcada"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                প্রণামী সংযুক্ত করুন
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/dashboard/useralllcada"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                প্রণামী সমূহ
                              </Link>
                            </li>
                          </>
                        ) : null}
                        {!loading &&
                        !isLoading &&
                        user?.email &&
                        data &&
                        data?.email &&
                        data?.role === "admin" ? (
                          <>
                            <li>
                              <Link
                                href="/dashboard/addmarquee"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                টাইটেল সংযুক্ত করুন
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/dashboard/titleupdate"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                টাইটেলসমূহ
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/dashboard/dues"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                বকেয়া তৈরি ফর্ম
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/dashboard/dues-update"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                বকেয়া আপডেট ফর্ম
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/dashboard/google-meet"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                গুগোল মিট
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/dashboard/village-people"
                                className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                              >
                                গ্রামবাসী
                              </Link>
                            </li>
                          </>
                        ) : null}
                      </ul>
                    </>
                  ) : null}

                  <hr className="my-4 md:min-w-full" />
                  <h6 className="md:min-w-full text-blueGray-500 text-xs uppercase font-bold block pt-1 pb-2 no-underline md:pl-6">
                    হিসাব কেন্দ্রে
                  </h6>
                  <ul className="text-md my-4 px-4 space-y-3">
                    {!loading &&
                    !isLoading &&
                    user?.email &&
                    data &&
                    data?.email &&
                    data?.role === "admin" ? (
                      <>
                        <li>
                          <Link
                            href="/dashboard/pujaparbon"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            পূজার হিসাব তৈরি ফর্ম
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/dashboard/create-earn"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            আয়ের বিবারণ তৈরি ফর্ম
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/dashboard/create-spend"
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            ব্যায়ের বিবারণ তৈরি ফর্ম
                          </Link>
                        </li>
                        <li>
                          <a
                            href="https://rbc-server.vercel.app/api/v1/pdv-csv-generate/pdf"
                            download
                            className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                          >
                            হিসাব ডাউনলোড
                          </a>
                        </li>
                      </>
                    ) : null}
                  </ul>
                  <hr className="my-4 md:min-w-full" />
                  <h6 className="md:min-w-full text-blueGray-500 text-xs uppercase font-bold block pt-1 pb-2 no-underline md:pl-6">
                    ফিরে যান
                  </h6>
                  <ul className="text-md my-4 px-4 space-y-3">
                    <li>
                      <Link
                        href="/"
                        className="pl-3 hover:text-orange-400 text-md flex items-center hover:font-bold"
                      >
                        <IoMdArrowRoundBack /> <span className="ml-2">হোম</span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* //Outlet Decleara */}
        <div className="md:w-3/4 mb-16">
          <div className="w-full bg-gradient-to-br via-blue-800 from-violet-600 to-violet-700 py-6 text-yellow-400 ">
            <h1 className="text-center text-2xl">
              স্বাগতম{" "}
              <span className="text-white block mt-2 animate-pulse">
                {user && user?.displayName}
              </span>
            </h1>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
