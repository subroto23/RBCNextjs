"use client";
import {
  useAutoEventsSmsMutation,
  useAutometicMonthDueSmsMutation,
  usePostEventsSmsMutation,
} from "@/redux/services/EmailSendApi/SendEmailAPi";
import { useState } from "react";
import ReactQuill from "react-quill";
import Swal from "sweetalert2";
import "react-quill/dist/quill.snow.css";
import isAdmin from "@/middleware/isAdmin";
import { useGetAllUsersQuery } from "@/redux/services/authUser/authUserSlice";

const EventsComponents = () => {
  const [postEvents] = usePostEventsSmsMutation();
  const [dueSmsSend] = useAutometicMonthDueSmsMutation();
  const [evendSmsSend] = useAutoEventsSmsMutation();

  const { data } = useGetAllUsersQuery();
  const [details, setDetails] = useState("");
  const handleSubmitEventsData = (e) => {
    e.preventDefault();
    const subject = e.target.subject.value;
    const email = e.target.email.value;
    const sendingValue = { subject, email, text: details };
    postEvents(sendingValue)
      .unwrap()
      .then(() => {
        setDetails("");
        Swal.fire("ই-মেইল সেন্ড হয়েছে");
      });
  };

  const handleEventsSms = async () => {
    try {
      const res = await evendSmsSend({}).unwrap();
      if (res.message) {
        Swal.fire("ি-মেইল সেন্ড সফল হয়েছে");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleDueSms = async () => {
    try {
      const res = await dueSmsSend({}).unwrap();
      if (res.message) {
        Swal.fire("ই-মেইল সেন্ড সফল হয়েছে");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="md:p-4 p-1 text-justify border px-2">
      <div className="my-4 flex">
        <button
          onClick={handleEventsSms}
          class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-3"
        >
          অটোমেটিক উৎসবের ইমেইল করুন
        </button>
        <button
          onClick={handleDueSms}
          class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          বকেয়ার ইমেইল সেন্ড করুন
        </button>
      </div>

      <h1 className="text-center font-bold py-3 mb-4">
        ব্যাক্তিগত ইমেইল সেন্ড করুন
      </h1>
      <div>
        <form
          onSubmit={handleSubmitEventsData}
          className="md:w-3/4 max-w-5xl mx-auto"
        >
          <div className="grid grid-y-6 space-y-6  px-4 ">
            <div>
              <label className="text-xl">ই-মেইল গ্রহণকারী নির্বাচন করুন</label>
              <div>
                <select
                  className="select select-bordered w-full text-center"
                  name="email"
                  required
                >
                  <option disabled selected>
                    নির্বাচন করুন
                  </option>
                  {data?.map((el) => (
                    <option key={el?.id} value={el?.email} className="py-2">
                      {el?.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="my-1">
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

            <div>
              <ReactQuill
                className="h-72 mb-12"
                theme="snow"
                placeholder="ইমেইল লিখুন"
                value={details}
                onChange={setDetails}
                required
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

export default isAdmin(EventsComponents);
