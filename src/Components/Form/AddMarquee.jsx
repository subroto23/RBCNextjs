"use client";
import isAdmin from "@/middleware/isAdmin";
import { useAddMarqueeMutation } from "@/redux/services/marqueApi/marqueApiSlice";
import Swal from "sweetalert2";

const AddMarquee = () => {
  const [addMarquee] = useAddMarqueeMutation();
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = form.get("title");
    const formValues = { title };
    addMarquee(formValues)
      .unwrap()
      .then(() => {
        Swal.fire("সফলভাবে সংযোজন হয়েছে");
        e.target.reset();
      })
      .catch("সংযোজন করা যায় নি");
  };
  return (
    <div className=" max-w-7xl mx-auto bg-gray-100 py-4">
      <div>
        <h1 className="text-gredent mt-2 mb-4">টাইটেল তৈরির ফর্ম</h1>
        <form onSubmit={handleSubmit}>
          <div className="space-y-6 border px-4">
            <div className="my-1">
              <label htmlFor="name">টাইটেল তৈরি করুন</label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="title"
                id=""
                placeholder="টাইটেল লিখুন"
                required
              />
            </div>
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

export default isAdmin(AddMarquee);
