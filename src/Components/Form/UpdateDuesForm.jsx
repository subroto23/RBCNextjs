"use client";
import {
  useGetIdBasedDuesQuery,
  useUpdateDueValueMutation,
} from "@/redux/services/dues/duesApi";
import { convertNumber } from "../utils/banglaEnglishNumberConverter";
import Swal from "sweetalert2";
import LoadingSpenieer from "../LoadingSpeiner/Loading";

const UpdateDuesForm = ({ id }) => {
  const { data, isLoading } = useGetIdBasedDuesQuery(id);
  const [updateDues] = useUpdateDueValueMutation();
  if (isLoading) {
    return <LoadingSpenieer />;
  }
  const duesPayloadData = data?.payload?.dataValue;
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newPaid = convertNumber(e.target.newPaid.value);
    const updateDatas = {
      id: duesPayloadData?._id,
      paidTk: Number(duesPayloadData?.paidTk) + Number(newPaid),
    };
    // //Send Data
    updateDues(updateDatas)
      .unwrap()
      .then(() => {
        Swal.fire("সংযোজন করা হয়েছে");
        e.target.reset();
      });
  };
  return (
    <>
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
                বকেয়াকারীর নাম:
              </label>

              <input
                type="text"
                name="name"
                readOnly
                placeholder="বকেয়াকারীর নাম লিখুব"
                value={duesPayloadData?.name}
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
                বকেয়ার বিবারণ
              </label>
              <input
                type="text"
                name="source"
                readOnly
                value={duesPayloadData?.source}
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
                পূর্বের প্রদানকৃত অর্থের পরিমাণ
              </label>
              <input
                type="text"
                name="fixedTk"
                readOnly
                value={duesPayloadData?.paidTk}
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
                নতুন প্রদানকৃত অর্থের পরিমাণ
              </label>
              <input
                type="text"
                name="newPaid"
                placeholder="অর্থের পরিমাণ লিখুন"
                required
                className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              />
            </div>
          </div>
          <div>
            <input
              className="btn-gredient w-full"
              type="submit"
              value="আপডেট করুন"
            />
          </div>
        </form>
      </div>
    </>
  );
};

export default UpdateDuesForm;
