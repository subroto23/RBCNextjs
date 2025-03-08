"use client";
import isAdmin from "@/middleware/isAdmin";
import { useAddBottomAppsBannerMutation } from "@/redux/services/bannerImage/appsBottomBannerApi";
import Swal from "sweetalert2";
import AppsBottomBannerDelete from "./AppsDeleteBottomBanner";

const AppsBottomBanner = () => {
  const [addBottomBanner] = useAddBottomAppsBannerMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const imageUrl = e.target.bannerImageUrl.value;
    const bannerTitle = e.target.bannerTitle.value;
    addBottomBanner({ title: bannerTitle, url: imageUrl })
      .unwrap()
      .then(() => {
        e.target.reset();
        Swal.fire("ইমেজ সংযোজন হয়েছে");
      });
  };
  return (
    <div className="max-w-7xl mx-auto bg-gray-100 py-4">
      <div>
        <h1 className="text-gredent my-4">অ্যাপস বোটম ব্যানার তৈরি ফর্ম</h1>
        <form onSubmit={handleSubmit}>
          <div className="space-y-6 border px-4">
            <div className="my-2">
              <label htmlFor="title">ব্যানারের নাম লিখুন</label>
              <input
                className="block w-full mt-1 px-4 rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="bannerTitle"
                placeholder="ব্যানারের নাম লিখুন"
                required
              />
            </div>
            <div className="my-1">
              <label htmlFor="name">ব্যানারের লিংক সংযোগ করুন</label>
              <input
                className="block w-full px-4 mt-1 rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="bannerImageUrl"
                placeholder="250px X 130px ছবির লিংক"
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
      <AppsBottomBannerDelete />
    </div>
  );
};

export default isAdmin(AppsBottomBanner);
