"use client";
import { IoMdArrowRoundBack } from "react-icons/io";
import Image from "@/Components/ui/SmartImage";
import Link from "next/link";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";

const UserDashboard = () => {
  const activeRouteStyle = ({ isActive }) => {
    return {
      color: isActive ? "#2ecc71" : "",
      fontWeight: isActive ? "bold" : "",
    };
  };
  return (
    <div className="max-w-screen-xl mx-auto h-fit md:border-r md:border-t md:border-orange-400 md:pr-4">
      <div className="flex md:flex-row flex-col gap-x-6">
        <div className="md:w-1/4 w-full">
          <div className="border-r shadow-lg bg-[#071e34]  h-full">
            <div className="flex-col min-h-screen px-2  flex flex-wrap items-center justify-between w-full mx-auto overflow-y-auto overflow-x-hidden">
              <div className="flex h-auto text-white flex-col  opacity-100 relative mt-4 overflow-y-auto overflow-x-hidden  items-center flex-1 rounded w-full">
                <Image
                  //   src={user?.photoURL}
                  src=""
                  alt="Profile"
                  className="rounded-full w-36 h-36 mt-8 border-4 mb-6"
                  width={720}
                  height={720}
                />
                <div className="md:flex-col md:min-w-full flex flex-col md:justify-center md:items-center list-none mb-6">
                  <hr className="my-4 md:min-w-full" />
                  <h6 className="md:min-w-full text-blueGray-500 text-xs uppercase font-bold block pt-1 pb-2 no-underline md:pl-6">
                    Information
                  </h6>
                  <ul className="text-md my-4 px-4 space-y-3">
                    <li>
                      <Link
                        href="/admin/dashboard/profile"
                        className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                      >
                        Admin Profile
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/admin/dashboard/users"
                        className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                      >
                        Manage Users
                      </Link>
                    </li>
                  </ul>
                  <hr className="my-4 md:min-w-full" />
                  <h6 className="md:min-w-full text-blueGray-500 text-xs uppercase font-bold block pt-1 pb-2 no-underline md:pl-6">
                    Meal Management
                  </h6>
                  {/* className="text-xs uppercase py-3 font-bold block text-blueGray-800 hover:text-blueGray-500" */}
                  <ul className="text-md my-4 px-4 space-y-3">
                    <li>
                      <Link
                        href="/admin/dashboard/addmeal"
                        className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                      >
                        Add Meals
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/admin/dashboard/meals"
                        className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                      >
                        All Meals
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/admin/dashboard/serve-meals"
                        className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                      >
                        Serve Meals
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/admin/dashboard/reviews"
                        className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                      >
                        All Reviews
                      </Link>
                    </li>
                  </ul>
                  <hr className="my-4 md:min-w-full" />
                  <h6 className="md:min-w-full text-blueGray-500 text-xs uppercase font-bold block pt-1 pb-2 no-underline md:pl-6">
                    Upcomming
                  </h6>
                  <ul className="text-md my-4 px-4 space-y-3">
                    <li>
                      <Link
                        href="/admin/dashboard/upcomming"
                        className="pl-3 hover:text-orange-400 text-md hover:font-bold"
                      >
                        All Meals
                      </Link>
                    </li>
                  </ul>
                  <hr className="my-4 md:min-w-full" />
                  <h6 className="md:min-w-full text-blueGray-500 text-xs uppercase font-bold block pt-1 pb-2 no-underline md:pl-6">
                    Back To
                  </h6>
                  <ul className="text-md my-4 px-4 space-y-3">
                    <li>
                      <Link
                        href="/"
                        className="pl-3 hover:text-orange-400 text-md flex items-center hover:font-bold"
                      >
                        <IoMdArrowRoundBack />{" "}
                        <span className="ml-2">Home</span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* //Outlet Decleara */}
        <div className="flex-1 "></div>
      </div>
    </div>
  );
};

export default isNotOnlyUser(UserDashboard);
