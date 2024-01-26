"use client";
import Image from "next/image";
import { useContext } from "react";
import { AuthContext } from "../AuthProvider/AuthProvider";
import isAuth from "@/middleware/isAuth";

const UserProfile = () => {
  const { user } = useContext(AuthContext);
  return (
    <section className="mt-10 overflow-hidden bg-gray-50 md:pt-0 sm:pt-16 2xl:pt-16">
      <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid items-center grid-cols-1 md:grid-cols-2">
          <div className="md:pr-6">
            <h2 className="text-3xl text-violet-600  font-bold leading-tight sm:text-4xl lg:text-5xl">
              হাই,আমি {user?.displayName}
              <br className="block sm:hidden" />
            </h2>

            <p className="mt-4 text-xl text-violet-500 font-bold md:mt-8">
              <span className="relative inline-block">
                <span className="absolute inline-block w-full bottom-0.5 h-1 bg-violet-600 "></span>
                <span className="relative"> আমার ই-মেইল </span>
              </span>
              <br />
              {user?.email}
            </p>
          </div>

          <div>
            <Image
              width={100}
              height={100}
              className=" w-full rounded-ee-3xl rounded-ss-3xl rounded xl:max-w-lg xl:mx-auto 2xl:origin-bottom 2xl:scale-110 ml-2"
              src={user?.photoURL}
              alt="Image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default isAuth(UserProfile);
