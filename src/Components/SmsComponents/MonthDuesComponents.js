"use client";

import { usePostMonthDueSmsMutation } from "@/redux/services/EmailSendApi/SendEmailAPi";
import { useState } from "react";
import ReactQuill from "react-quill";
import Swal from "sweetalert2";
import "react-quill/dist/quill.snow.css";
import isAdmin from "@/middleware/isAdmin";

const MonthDuesComponents = () => {
  const [postMonthDuesEmail] = usePostMonthDueSmsMutation();
  const [details, setDetails] = useState("");
  const handleSubmitMonthDues = (e) => {
    const subject = e.target.subject.value;
    e.preventDefault();
    postMonthDuesEmail({ text: details, subject })
      .unwrap()
      .then((res) => {
        setDetails("");
        Swal.fire("ই-মেইল সেন্ড হয়েছে");
      });
  };
  return (
    <div className="md:p-4 p-1 text-justify border px-2 my-8">
      <h1 className="text-center font-bold py-3">
        সকলের জন্য ই-মেইল সেন্ড করুন
      </h1>
      <div>
        <form
          onSubmit={handleSubmitMonthDues}
          className="md:w-3/4 max-w-5xl mx-auto"
        >
          <div className="mb-8 md:px-4">
            <label className="text-label" htmlFor="title">
              ই-মেইলের সাবজেক্ট লিখুন
            </label>
            <input
              className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset  focus:ring-indigo-600 sm:text-sm sm:leading-6"
              type="text"
              name="subject"
              placeholder="ই-মেইলের সাবজেক্ট লিখুন"
              required
            />
          </div>
          <div className="grid grid-y-6 space-y-12  px-4">
            <div>
              <ReactQuill
                className="h-72 mb-12"
                theme="snow"
                placeholder="ইমেইল লিখুন"
                value={details}
                onChange={setDetails}
              />
            </div>
            <div>
              <input
                className="btn btn-ghost text-white cursor-pointer hover:text-black bg-primary w-full"
                type="submit"
                value="ইমেইল করুন"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default isAdmin(MonthDuesComponents);
