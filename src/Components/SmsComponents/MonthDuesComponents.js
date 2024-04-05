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
    e.preventDefault();
    postMonthDuesEmail({ text: details })
      .unwrap()
      .then((res) => {
        setDetails("");
        Swal.fire("ই-মেইল সেন্ড হয়েছে");
      });
  };
  return (
    <div className="md:p-4 p-1 text-justify border px-2 my-8">
      <h1 className="text-center font-bold py-3">
        মাসিক চাঁদা বকেয়ার ই-মেইল সেন্ড করুন
      </h1>
      <div>
        <form
          onSubmit={handleSubmitMonthDues}
          className="md:w-3/4 max-w-5xl mx-auto"
        >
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
