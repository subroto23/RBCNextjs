"use client";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useContext } from "react";

const GoogleLogIn = () => {
  const { handleGlogin } = useContext(AuthContext);
  const handleGoogleLogin = async () => {
    await handleGlogin()
      .then((result) => console.log(result.user))
      .catch((error) => console.log(error, error.message));
  };
  return (
    <>
      <button
        onClick={handleGoogleLogin}
        className="text-sm font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_#3b71ca]"
      >
        গুগোলের মাধ্যমে লগইন করুন
      </button>

      {/* {gLoginUser && (
        <div>
          <p>{gLoginUser?.displayName}</p>
          <p>Email:{gLoginUser?.email}</p>
          <img src={gLoginUser?.photoURL} alt="" />
        </div>
      )} */}
    </>
  );
};

export default GoogleLogIn;
