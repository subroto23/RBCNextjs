"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import Link from "next/link";

import {
  FaGoogle,
  FaLock,
  FaClock,
  FaCalendarAlt,
  FaCopy,
  FaLink,
} from "react-icons/fa";

import isAdmin from "@/middleware/isAdmin";

import {
  useAddMeetLinkMutation,
  useGetMeetUrlQuery,
} from "@/redux/services/googelMeet/googleMeetApiSlice";

const GoogleMeetPage = () => {
  const [addMeetLink, { isLoading: addLoading }] =
    useAddMeetLinkMutation();

  const { data, isLoading } = useGetMeetUrlQuery();

  const meetData = data?.data;

  const [previewData, setPreviewData] = useState({
    title: "",
    meetLink: "",
    password: "",
    meetingTime: "",
    meetingDate: "",
  });

  // Input Change
  const handleChange = (e) => {
    setPreviewData({
      ...previewData,
      [e.target.name]: e.target.value,
    });
  };

  // Copy Link
  const handleCopy = async () => {
    const link =
      previewData?.meetLink || meetData?.meetLink;

    if (!link) return;

    await navigator.clipboard.writeText(link);

    Swal.fire({
      icon: "success",
      title: "মিটিং লিংক কপি হয়েছে",
      timer: 1200,
      showConfirmButton: false,
    });
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addMeetLink(previewData).unwrap();

      Swal.fire({
        icon: "success",
        title: "মিটিং সংযোজন করা হয়েছে",
        timer: 1500,
        showConfirmButton: false,
      });

      e.target.reset();

      setPreviewData({
        title: "",
        meetLink: "",
        password: "",
        meetingTime: "",
        meetingDate: "",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "কিছু সমস্যা হয়েছে",
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:py-10">

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-10">

        {/* ================= FORM ================= */}
        <div className="bg-white shadow-2xl rounded-3xl border p-4 sm:p-6 md:p-8">

          <div className="flex items-center gap-3 mb-8">
            <div className="bg-[rgb(var(--brand-solid))] text-white p-3 rounded-2xl">
              <FaGoogle className="text-2xl" />
            </div>

            <div>
              <h1 className="card-title">
                গুগোল মিটিং সংযোগ করুন
              </h1>

              <p className="text-sm text-muted mt-1">
                নতুন অনলাইন মিটিং যুক্ত করুন
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* Title */}
            <div>
              <label className="font-semibold block mb-2">
                মিটিং টাইটেল
              </label>

              <input
                type="text"
                name="title"
                required
                onChange={handleChange}
                placeholder="মিটিংয়ের টাইটেল লিখুন"
                className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-[rgb(var(--brand))]"
              />
            </div>

            {/* Link */}
            <div>
              <label className="font-semibold block mb-2">
                গুগোল মিট লিংক
              </label>

              <input
                type="url"
                name="meetLink"
                required
                onChange={handleChange}
                placeholder="https://meet.google.com/"
                className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-[rgb(var(--brand))]"
              />
            </div>

            {/* Password */}
            <div>
              <label className="font-semibold block mb-2">
                পাসওয়ার্ড (Optional)
              </label>

              <input
                type="text"
                name="password"
                onChange={handleChange}
                placeholder="পাসওয়ার্ড লিখুন"
                className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-[rgb(var(--brand))]"
              />
            </div>

            {/* Date */}
            <div>
              <label className="font-semibold block mb-2">
                মিটিং তারিখ
              </label>

              <input
                type="date"
                name="meetingDate"
                required
                onChange={handleChange}
                className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-[rgb(var(--brand))]"
              />
            </div>

            {/* Time */}
            <div>
              <label className="font-semibold block mb-2">
                মিটিং সময়
              </label>

              <input
                type="text"
                name="meetingTime"
                required
                onChange={handleChange}
                placeholder="10:00 PM"
                className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-[rgb(var(--brand))]"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={addLoading}
              className="w-full bg-gradient-to-r from-[#2a2185] to-[#5a3fd6] text-white font-bold py-4 rounded-2xl hover:scale-[1.01] duration-300"
            >
              {addLoading
                ? "সংযোজন হচ্ছে..."
                : "মিটিং সংযোজন করুন"}
            </button>
          </form>
        </div>

        {/* ================= PREVIEW ================= */}
        <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border">

          {/* Header */}
          <div className="bg-gradient-to-r from-[#2a2185] to-[#5a3fd6] p-5 md:p-7 text-white">

            <div className="flex items-center gap-3">
              <FaGoogle className="text-3xl" />

              <div>
                <h1 className="page-title">
                  মিটিং প্রিভিউ
                </h1>

                <p className="text-sm text-white/90 mt-1">
                  লাইভ প্রিভিউ দেখুন
                </p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-4 sm:p-5 md:p-8 space-y-5">

            {/* Title */}
            <div className="bg-gray-100 rounded-2xl p-5">
              <h2 className="card-title text-center break-words">
                {previewData?.title ||
                  meetData?.title ||
                  "মিটিং টাইটেল"}
              </h2>
            </div>

            {/* Link Box */}
            <div className="border rounded-2xl p-4 bg-slate-50">

              <div className="flex items-center gap-2 mb-3">
                <FaLink className="text-[rgb(var(--brand))]" />

                <h3 className="font-bold">
                  মিটিং লিংক
                </h3>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">

                <div className="flex-1 bg-white border rounded-xl px-4 py-3 break-all text-sm">
                  {previewData?.meetLink ||
                    meetData?.meetLink ||
                    "মিটিং লিংক"}
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="bg-[rgb(var(--brand-solid))] hover:bg-[rgb(var(--brand)/0.9)] text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 duration-300"
                >
                  <FaCopy />
                  কপি
                </button>
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Date */}
              <div className="border rounded-2xl p-5 flex items-center gap-4 bg-[rgb(var(--brand)/0.08)]">

                <div className="bg-[rgb(var(--brand-solid))] text-white p-4 rounded-full">
                  <FaCalendarAlt />
                </div>

                <div>
                  <p className="text-sm text-muted">
                    মিটিং তারিখ
                  </p>

                  <h3 className="card-title break-words">
                    {previewData?.meetingDate ||
                      meetData?.meetingDate ||
                      "তারিখ"}
                  </h3>
                </div>
              </div>

              {/* Time */}
              <div className="border rounded-2xl p-5 flex items-center gap-4 bg-[rgb(var(--success)/0.08)]">

                <div className="bg-[#15803d] text-white p-4 rounded-full">
                  <FaClock />
                </div>

                <div>
                  <p className="text-sm text-muted">
                    মিটিং সময়
                  </p>

                  <h3 className="card-title break-words">
                    {previewData?.meetingTime ||
                      meetData?.meetingTime ||
                      "সময়"}
                  </h3>
                </div>
              </div>
            </div>

            {/* Password */}
            {(previewData?.password ||
              meetData?.password) && (
              <div className="border rounded-2xl p-5 bg-yellow-50 flex items-center gap-4">

                <div className="bg-yellow-500 text-white p-4 rounded-full">
                  <FaLock />
                </div>

                <div className="overflow-hidden">
                  <p className="text-sm text-muted">
                    পাসওয়ার্ড
                  </p>

                  <h3 className="card-title break-all">
                    {previewData?.password ||
                      meetData?.password}
                  </h3>
                </div>
              </div>
            )}

            {/* Join Button */}
            <div className="pt-2">
              <Link
                href={
                  previewData?.meetLink ||
                  meetData?.meetLink ||
                  "#"
                }
                target="_blank"
                className="w-full block text-center bg-gradient-to-r from-[#2a2185] to-[#5a3fd6] hover:scale-[1.01] duration-300 text-white font-bold py-4 rounded-2xl text-lg shadow-lg"
              >
                মিটিং এ যোগ দিন
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="text-center mt-6 font-semibold">
          ডেটা লোড হচ্ছে...
        </div>
      )}
    </div>
  );
};

export default isAdmin(GoogleMeetPage);