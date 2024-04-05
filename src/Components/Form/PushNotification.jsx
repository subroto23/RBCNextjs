"use client";
import isAdmin from "@/middleware/isAdmin";
import Swal from "sweetalert2";
import { PushNotification } from "../utils/pushNotification";
import { useGetAllTokensQuery } from "@/redux/services/PushNotificationApi/PushNotificationSlice";

const PujaParbonForm = () => {
  const { data: fcmToken, isLoading: loader } = useGetAllTokensQuery();
  if (loader) {
    return;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const body = e.target.body.value;
    const image = e.target.image.value;
    await PushNotification(fcmToken, title, body, image).then((res) => {
      Swal.fire("নোটিফিকেশন সেন্ড হয়েছে");
      e.target.reset();
    });
  };
  return (
    <div className="md:p-4 p-1 text-justify border px-2 my-8">
      <h1 className="text-center font-bold py-3">
        মাসিক চাঁদা বকেয়ার ই-মেইল সেন্ড করুন
      </h1>
      <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto my-12">
        <div className="w-full px-3 mb-6 md:mb-0 space-y-6">
          <label
            className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
            for="grid-first-name"
          >
            ্নোটিফিকেশন টাইটেল
          </label>
          <input
            type="text"
            name="title"
            className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
            required
          />
        </div>
        <div className="flex flex-wrap -mx-3 my-6">
          <div className="w-full  px-3 mb-6 md:mb-0 space-y-6 ">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              নোটিফিকেশন বিস্তারিত
            </label>

            <input
              type="text"
              name="body"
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
              নোটিফিকেশনর ছবির লিংক
            </label>

            <input
              type="text"
              name="image"
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              placeholder="http://www.photo.com"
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
