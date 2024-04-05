"use client";
import isAdmin from "@/middleware/isAdmin";
import { useState } from "react";
import Swal from "sweetalert2";
import { convertNumber } from "../utils/banglaEnglishNumberConverter";
import { useAddNewSpendsMutation } from "@/redux/services/spends/spendsApi";

const SpendForm = () => {
  const [catagory, setCatagory] = useState("");
  const [type, setType] = useState("");
  const [addSpend] = useAddNewSpendsMutation();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const spendDate = e.target.spendDate.value;
    const spenderName = e.target.spenderName.value;
    const spendDetails = e.target.spendDetails.value;
    const spendValue = Number(convertNumber(e.target.spendValue.value));
    const spendData = {
      spendDate,
      spenderName,
      spendDetails,
      spendValue,
      catagory,
      type,
    };
    //Send Data
    addSpend(spendData)
      .unwrap()
      .then(() => {
        Swal.fire("সংযোজন করা হয়েছে");
        e.target.reset();
      });
  };
  return (
    <div className="md:p-4 p-1 text-justify border px-2 my-8">
      <h1 className="text-center font-bold py-3">ব্যায়ের বিবারণ ফর্ম</h1>
      <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto my-12">
        <div className="w-full px-3 mb-6 md:mb-0 space-y-6">
          <label
            className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
            for="grid-first-name"
          >
            ব্যায়ের টাইপ নির্বাচন করুন
          </label>
          <select
            onChange={(e) => setCatagory(e.target.value)}
            className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            required
          >
            <option value="">ক্যাটাগরি নির্বাচন করুন</option>
            <option value="rbc">ক্লাব</option>
            <option value="village">গ্রাম</option>
            <option value="bank">ব্যাংকে জমা</option>
          </select>
        </div>
        <div className="w-full px-3 mb-6 md:mb-0 space-y-6 mt-6">
          <label
            className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
            for="grid-first-name"
          >
            ব্যায়ের ধরন নির্বাচন করুন
          </label>
          <select
            onChange={(e) => setType(e.target.value)}
            className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            required
          >
            <option value="">ধরন নির্বাচন করুন</option>
            <option value="bidhut">বিদ্যৎ বিল</option>
            <option value="tv">টিভি মেরামত</option>
            <option value="onudan">অনুদান</option>
            <option value="festival">উৎসব আয়োজনে</option>
            <option value="bank">ব্যাংকে জমা</option>
            <option value="others">অন্যন্য ব্যায়</option>
          </select>
        </div>
        <div className="w-full px-3 mb-6 md:mb-0 space-y-6 mt-6">
          <label
            className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
            for="grid-first-name"
          >
            ব্যায়ের তারিখ লিখুন
          </label>
          <input
            type="date"
            name="spendDate"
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
              ব্যায়কারীর নাম লিখুন
            </label>

            <input
              type="text"
              name="spenderName"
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
              ব্যায়ের বিবারণ লিখুনঃ
            </label>

            <input
              type="text"
              name="spendDetails"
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
              name="spendValue"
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

export default isAdmin(SpendForm);
