"use client";

import isAdmin from "@/middleware/isAdmin";
import { Divider } from "@mui/material";
import axios from "axios";
import { useState } from "react";
import Swal from "sweetalert2";
import { convertNumber } from "../utils/banglaEnglishNumberConverter";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { formats, modules } from "../utils/reactQuilConstants";
import { defaultValue } from "@/Constant";

const PujaParbonForm = () => {
  const [selectYear, setYearSelect] = useState("");
  const [catagory, setCatagory] = useState("");
  const [pronami, setPronami] = useState(defaultValue);
  const handleSubmit = (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const vPronami = e.target.pronami.value;
    const totalGift = e.target.totalGift.value;
    const govtGift = e.target.govtGift.value;
    const protima = e.target.protima.value;
    const birammon = e.target.birammon.value;
    const spendPuja = e.target.spendPuja.value;
    const prosadh = e.target.prosadh.value;
    const decoration = e.target.decoration.value;
    const boxLight = e.target.boxLight.value;
    const ancher = e.target.ancher.value;
    const otherSpand = e.target.other.value;
    const postValues = {
      title,
      catagory,
      selectYear,
      pronami,
      income: [
        {
          vPronami: Number(convertNumber(vPronami)) || 0,
        },
        {
          totalGift: Number(convertNumber(totalGift)) || 0,
        },
        {
          govtGift: Number(convertNumber(govtGift)) || 0,
        },
      ],
      spend: [
        {
          protima: Number(convertNumber(protima)) || 0,
        },
        {
          birammon: Number(convertNumber(birammon)) || 0,
        },
        {
          spendPuja: Number(convertNumber(spendPuja)) || 0,
        },
        {
          prosadh: Number(convertNumber(prosadh)) || 0,
        },
        {
          decoration: Number(convertNumber(decoration)) || 0,
        },
        {
          boxLight: Number(convertNumber(boxLight)) || 0,
        },
        {
          ancher: Number(convertNumber(ancher)) || 0,
        },
        {
          otherSpand: Number(convertNumber(otherSpand)) || 0,
        },
      ],
    };
    axios
      .post("https://rbc-server.vercel.app/puja/parbon/create", postValues)
      .then(() => {
        Swal.fire("সফলভাবে সংযোজন করা হয়েছে");
        e.target.reset();
      });
  };

  let years = [];
  for (let i = 2015; i <= 2040; i++) {
    years.push(i);
  }
  return (
    <div>
      <h1 className="text-xl text-center mt-12 font-bold">
        পূজা পার্বনের হিসাব তৈরি ফর্ম
      </h1>
      <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto my-12">
        <div className="w-full px-3 mb-6 md:mb-0 space-y-6">
          <label
            className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
            for="grid-first-name"
          >
            পূজার টাইটেল লিখুন
          </label>
          <input
            type="text"
            name="title"
            className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            required
          />
        </div>

        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              পূজার বছর নির্বাচন করুন
            </label>
            <select
              onChange={(e) => setYearSelect(e.target.value)}
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            >
              <option value="">বছর নির্বাচন করুন</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              পূজার ক্যাটাগরি
            </label>
            <select
              onChange={(e) => setCatagory(e.target.value)}
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            >
              <option value="">ক্যাটাগরি নির্বাচন করুন</option>
              <option value="durga">দূর্গা পূজা</option>
              <option value="kali">কালী পূজা</option>
              <option value="sorosothi">সরস্বতী পূজা</option>
              <option value="chotoro">চৈত্র পূজা</option>
              <option value="basto">বাস্ত পূজা</option>
            </select>
          </div>
        </div>

        <Divider align="center">আয়ের বিবারণ</Divider>
        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              গ্রামীদের প্রণামীর মোট অর্থ
            </label>

            <input
              type="text"
              name="pronami"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            />
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 mt-6 mb-12">
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              বাইরের অনুদানের পরিমান
            </label>

            <input
              type="text"
              name="totalGift"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            />
          </div>
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              সরকারী অনুদান
            </label>
            <input
              type="text"
              name="govtGift"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            />
          </div>
        </div>

        {/* ///////////////////// ব্যায়ের বিবারণ//////// ///////////////////////*/}
        <Divider align="center">ব্যায়ের বিবারণ</Divider>
        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              প্রতীমা বাবদ ব্যায়
            </label>

            <input
              type="text"
              name="protima"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            />
          </div>
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              ব্রাহ্মণের দক্ষিণা
            </label>
            <input
              type="text"
              name="birammon"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            />
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              পূজা বাবদ ব্যায়
            </label>

            <input
              type="text"
              name="spendPuja"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            />
          </div>
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              প্রসাধ বাবদ
            </label>
            <input
              type="text"
              name="prosadh"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            />
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              ডেকোরেশন বাবদ
            </label>
            <input
              type="text"
              name="decoration"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            />
          </div>
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              বক্স লাইট বাবদ
            </label>

            <input
              type="text"
              name="boxLight"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            />
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              আনসার বাবদ ব্যায়
            </label>

            <input
              type="text"
              name="ancher"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            />
          </div>
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              অন্যান্য বাবদ ব্যায়
            </label>
            <input
              type="text"
              name="other"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            />
          </div>
          <div className="my-5">
            <label htmlFor="about">গ্রামের প্রণামীর বিবারণ</label>
            <ReactQuill
              className="h-72 mb-12"
              theme="snow"
              value={pronami}
              onChange={setPronami}
              modules={modules}
              formats={formats}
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

export default isAdmin(PujaParbonForm);
