"use client";
import isAdminOrModerator from "@/middleware/isAdminOrModerator";
import { useAddPujaCadaMutation } from "@/redux/services/pujaCada/PujaCadaSlice";
import Swal from "sweetalert2";

const CadaForm = () => {
  const [addPujaCada] = useAddPujaCadaMutation();
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const fixedTk = form.get("fixedTk");
    // const paidTk = form.get("paidTk");
    const formValues = { name, fixedTk, paidTk: 0 };
    addPujaCada(formValues)
      .unwrap()
      .then(() => {
        Swal.fire("সফলভাবে সংযোগ করা হয়েছে");
        e.target.reset();
      })
      .catch(() => {
        Swal.fire("আবার চেষ্টা করুন");
      });
  };
  return (
    <div data-aos="flip-up" className=" max-w-7xl mx-auto bg-gray-100 py-4">
      <div className="">
        <h1 className="text-gredent mt-2 mb-4">চাঁদা তৈরি করুন</h1>
        <form onSubmit={handleSubmit}>
          <div className="space-y-8 border px-4">
            <div className="my-1">
              <label htmlFor="name">চাঁদা প্রদানকারীর নাম</label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="name"
                id=""
                placeholder="নাম লিখুন"
                required
              />
            </div>
            <div className="my-1">
              <label htmlFor="fixedTk">ধার্যকৃত অর্থের পরিমাণ লিখুন</label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="number"
                name="fixedTk"
                id=""
                placeholder="পরিমাণ লিখুন"
              />
            </div>
            {/* <div className="my-1">
              <label htmlFor="paidTk">প্রদানকৃত অর্থের মোট পরিমাণ</label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="paidTk"
                id=""
                placeholder="পরিমাণ লিখুন"
              />
            </div> */}
            <div className="my-1">
              <input
                className="btn-gredient"
                type="submit"
                value="সংযোজন করুন"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default isAdminOrModerator(CadaForm);
