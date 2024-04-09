"use client";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import { useAddEventPostMutation } from "@/redux/services/EventApi/EventAPiSlice";
import { useGetAllTokensQuery } from "@/redux/services/PushNotificationApi/PushNotificationSlice";
import { Divider } from "@mui/material";
import Swal from "sweetalert2";
import { PushNotification } from "../utils/pushNotification";

const AddEvent = () => {
  const [addEvent] = useAddEventPostMutation();
  const { data: fcmToken, isLoading: loader } = useGetAllTokensQuery();
  if (loader) {
    return;
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = form.get("title");
    const subtitle = form.get("subTitle");
    const date = form.get("date");
    const formValues = { title, subtitle, date };
    const image =
      "https://i.ibb.co/KD9KhkT/Orange-Elegant-Ugadi-Instagram-Post.jpg";
    addEvent(formValues)
      .unwrap()
      .then(async () => {
        await PushNotification(fcmToken, title, subtitle, image).then((res) => {
          e.target.reset();
        });
        e.target.reset();
        Swal.fire("সফলভাবে সংযোজন হয়েছে");
      });
  };

  return (
    <div>
      <div className="max-w-6xl mx-auto ">
        <Divider>
          <h1 className="text-gredent mt-4 mb-4 font-bold">উৎসবের ফর্ম </h1>
        </Divider>
        <form onSubmit={handleSubmit}>
          <div className="space-y-8 border px-4">
            <div className="my-1">
              <label className="text-label" htmlFor="title">
                টাইটেল
              </label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset  focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="title"
                placeholder="টাইটেল"
                required
              />
            </div>
            <div className="my-1">
              <label className="text-label" htmlFor="subtitle">
                বিবারণ ৩০ অক্ষরের মধ্যে
              </label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="subTitle"
                placeholder="কোথায় অনুষ্ঠান / কোন বাড়ীতে"
              />
            </div>
            <div className="my-1">
              <label className="text-label" htmlFor="date">
                উৎসবের তারিখ
              </label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="date"
                name="date"
                id=""
                placeholder="উৎসবের তারিখ"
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
export default isNotOnlyUser(AddEvent);
