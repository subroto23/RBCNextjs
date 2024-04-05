"use client";
import isAdmin from "@/middleware/isAdmin";
import { useState } from "react";
import Swal from "sweetalert2";
import { convertNumber } from "../utils/banglaEnglishNumberConverter";
import { useAddNewEarnsMutation } from "@/redux/services/earns/earnsApi";

const EarnMoneyForm = () => {
  const [catagory, setCatagory] = useState("");
  const [type, setType] = useState("");
  const [addEarns] = useAddNewEarnsMutation();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const earnDate = e.target.earnDate.value;
    const senderName = e.target.senderName.value;
    const earnDetails = e.target.earnDetails.value;
    const earnValue = Number(convertNumber(e.target.earnValue.value));
    const earnsData = {
      earnDate,
      senderName,
      earnDetails,
      earnValue,
      catagory,
      type,
    };
    //Send Data
    addEarns(earnsData)
      .unwrap()
      .then(() => {
        Swal.fire("সংযোজন করা হয়েছে");
        e.target.reset();
      });
  };
  return (
    <div className="md:p-4 p-1 text-justify border px-2 my-8">
      <h1 className="text-center font-bold py-3">আয়ের বিবারণ ফর্ম</h1>
      <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto my-12">
        <div className="w-full px-3 mb-6 md:mb-0 space-y-6">
          <label
            className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
            for="grid-first-name"
          >
            প্রতিষ্ঠানের নাম নির্বাচন
          </label>
          <select
            onChange={(e) => setCatagory(e.target.value)}
            className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            required
          >
            <option value="">ক্যাটাগরি নির্বাচন করুন</option>
            <option value="rbc">ক্লাব</option>
            <option value="village">গ্রাম</option>
          </select>
        </div>
        <div className="w-full px-3 mb-6 md:mb-0 space-y-6 mt-6">
          <label
            className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
            for="grid-first-name"
          >
            আয়ের ধরন নির্বাচন করুন
          </label>
          <select
            onChange={(e) => setType(e.target.value)}
            className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            required
          >
            <option value="">ধরন নির্বাচন করুন</option>
            <option value="cada">মাসিক চাঁদা</option>
            <option value="dhak">ঢাকের দক্ষিণা</option>
            <option value="jomi">জমির অর্থ</option>
            <option value="extraPujaMoney">পূজার অতিরিক্ত অর্থ</option>
            <option value="others">অন্যন্য অর্থ</option>
          </select>
        </div>
        <div className="w-full px-3 mb-6 md:mb-0 space-y-6 mt-6">
          <label
            className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
            for="grid-first-name"
          >
            আয়ের তারিখ
          </label>
          <input
            type="date"
            name="earnDate"
            className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            required
          />
        </div>
        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              জমাদানকারীর নাম লিখুন
            </label>

            <input
              type="text"
              name="senderName"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            />
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              আয়ের বিবারণ লিখুনঃ
            </label>

            <input
              type="text"
              name="earnDetails"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              placeholder="বিবারণ"
            />
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              অর্থের পরিমাণ লিখুন
            </label>

            <input
              type="text"
              name="earnValue"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            />
          </div>
        </div>
        <div>
          <input
            className="btn-gredient w-full"
            type="submit"
            value="সংযোজন করুন"
          />
        </div>
      </form>
    </div>
  );
};

export default isAdmin(EarnMoneyForm);
