"use client";
import { useContext, useState } from "react";
import Link from "next/link";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useRouter } from "next/navigation";
import { auth, dbStorage } from "@/Components/Config/FirebaseConfig";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { sendEmailVerification } from "firebase/auth";
import { Button } from "@mui/material";
import { FaGoogle } from "react-icons/fa";
import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import Footer from "@/Components/Shared/Footer/Footer";
const SignUp = () => {
  const { handleRegistationFireBase, handleUpdateUser, handleGLogin } =
    useContext(AuthContext);
  const [errorRegistation, setErrorRegistation] = useState("");
  const [regiMsg, setRegimsg] = useState(null);
  const router = useRouter();
  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorRegistation("");
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const image = e.target.fill.files[0];
    //
    if (password.length < 6) {
      setErrorRegistation("পাসওয়ার্ড সর্বনিম্ন ৬ অক্ষরের হতে হবে।");
      return;
    }

    //Firebase Registation
    await handleRegistationFireBase(email, password)
      .then(async (userCredential) => {
        if (userCredential) {
          const id = userCredential.user.uid;
          //Image Upload
          const mountainsRef = ref(dbStorage, `${id}.jpg`);
          await uploadBytes(mountainsRef, image);
          const starsRef = ref(dbStorage, `${id}.jpg`);
          await getDownloadURL(starsRef).then(async (url) => {
            if (url) {
              await handleUpdateUser(name, url).then(async () => {
                await sendEmailVerification(auth.currentUser).then(() => {
                  setRegimsg(`${email} ভেরিফাই করতে আপনার ই-মেইলটি চেক করুন`);
                });
                // router.push("/login");
              });
            }
          });
        } //if end
      })
      .catch(() => {
        setRegimsg("রেজিস্টেশন করা যায় নি");
      });
  };
  return (
    <>
      <DateTimeHtml />
      <Navbar />
      <div className="flex items-center justify-center md:p-6">
        <div className="w-full md:max-w-4xl mx-auto  shadow-md p-2">
          <h3 className="text-gredent mb-8 pb-4">রেজিস্টেশন ফর্ম</h3>
          <form
            onSubmit={handleSignUp}
            encType="multipart/form-data"
            className="mt-12"
          >
            <div className="mb-5">
              <label className="mb-3 block text-base font-bold text-[#07074D]">
                সম্পূর্ন নাম লিখুন ইংরেজিতে{" "}
                <sup className=" text-red-600">*</sup>
              </label>
              <input
                type="text"
                name="name"
                placeholder="নাম লিখুন"
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
              />
            </div>
            <div className="mb-5">
              <label className="mb-3 block text-base font-bold text-[#07074D]">
                ই-মেইল লিখুন
              </label>
              <input
                type="email"
                name="email"
                placeholder="ই-মেইল লিখুন"
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
                required
              />
            </div>
            <div className="mb-5">
              <label className="mb-3 block text-base font-bold text-[#07074D]">
                পাসওয়ার্ড লিখুন
              </label>
              <input
                type="password"
                name="password"
                placeholder="পাসওয়ার্ড"
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
                required
              />
            </div>

            <div className="mb-5">
              <label className="mb-3 block text-base font-bold text-[#07074D]">
                আপনার ছবি সংযুক্ত করুন
              </label>
              <input
                type="file"
                name="fill"
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
                required
              />
            </div>
            <div className="text-center text-red-600 font-bold my-2">
              {regiMsg ||
                (errorRegistation && (
                  <span>{errorRegistation || regiMsg}</span>
                ))}
            </div>
            <div className="w-full mx-auto ">
              <button className="hover:shadow-form hover:bg-gray-500 w-full mx-auto rounded-full bg-[#6A64F1] py-3 px-8 text-center text-base font-semibold text-white  inline-block outline-none">
                সাবমিট করুন
              </button>
            </div>
          </form>
          <div
            className="my-4 flex bg-violet-600 md:w-1/2 w-full mx-auto rounded-full"
            // style={{ backgroundColor: "#55acee" }}
            role="button"
          >
            <Button
              onClick={() => handleGLogin()}
              className="btn-gredient text-white shadow-[0_4px_9px_-4px_#3b71ca]"
            >
              <span className="mr-5">
                <FaGoogle />
              </span>{" "}
              গুগোলের মাধ্যমে লগইন করুন
            </Button>
          </div>
          <div className="text-center pt-6">
            <Link
              href="/login"
              className="inline-block text-sm text-primary align-baseline hover:text-blue-800"
            >
              পূর্বেই রেজিস্টেশন করে থাকলে{" "}
              <Link href="/login" className="text-red-600 font-extrabold pl-3">
                এখানে ক্লিক করুন
              </Link>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SignUp;
