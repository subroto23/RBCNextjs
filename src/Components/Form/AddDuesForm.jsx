"use client";
import Swal from "sweetalert2";
import isAdmin from "@/middleware/isAdmin";
import { useCreateDuesMutation } from "@/redux/services/dues/duesApi";
import { convertNumber } from "../utils/banglaEnglishNumberConverter";

const DuesCreateForm = () => {
  const [addDues] = useCreateDuesMutation();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const source = e.target.source.value;
    const fixedTk = convertNumber(e.target.fixedTk.value);
    const addDuesDatas = {
      name,
      source,
      fixedTk,
      paidTk: "000",
    };
    // //Send Data
    addDues(addDuesDatas)
      .unwrap()
      .then(() => {
        Swal.fire("সংযোজন করা হয়েছে");
        e.target.reset();
      });
  };
  return (
    <div className="md:p-4 p-1 text-justify border px-2 my-8">
      <h1 className="text-center font-bold py-3">
        বকেয়া তৈরি করার ফর্ম পূরন করুন
      </h1>
      <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto my-12">
        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              বকেয়াকারীর নাম লিখুনঃ
            </label>

            <input
              type="text"
              name="name"
              required
              placeholder="বকেয়াকারীর নাম লিখুব"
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
              বকেয়ার বিবারণ লিখুন সাথে বছরঃ
            </label>
            <input
              type="text"
              name="source"
              required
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
              ধার্যকৃত অর্থের পরিমাণ লিখুনঃ
            </label>
            <input
              type="text"
              name="fixedTk"
              required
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

export default isAdmin(DuesCreateForm);
