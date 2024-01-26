"use client";

import isAdmin from "@/middleware/isAdmin";
import {
  useMarqueeIdBasedQuery,
  useMarqueeUpdateMutation,
} from "@/redux/services/marqueApi/marqueApiSlice";
import Swal from "sweetalert2";

const MarqueeUpdate = ({ id }) => {
  const { data: marqueeData } = useMarqueeIdBasedQuery(id);
  const [updateData] = useMarqueeUpdateMutation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = form.get("title");
    const formValues = { id, title };
    updateData(formValues)
      .unwrap()
      .then(() => {
        Swal.fire("সফলভাবে আপডেট হয়েছে");
        e.target.reset();
      })
      .catch(() => {
        Swal.fire("আপডেট করা যায় নি");
      });
  };
  return (
    <div className="max-w-7xl mx-auto bg-gray-100 py-4">
      <div>
        <h1 className="text-gredent mt-2 mb-4">টাইটেল আপডেট ফর্ম</h1>
        <form onSubmit={handleSubmit}>
          <div className="border px-4">
            <div className="my-1">
              <label htmlFor="name">আপডেট টাইটেল লিখুন</label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="title"
                defaultValue={marqueeData?.payload?.dataValue?.title}
              />
            </div>
            <div className="my-4">
              <input
                className="btn-gredient"
                type="submit"
                value="আপডেট করুন"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default isAdmin(MarqueeUpdate);
