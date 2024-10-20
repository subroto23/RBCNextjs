"use client";
import axios from "axios";
import { useContext } from "react";
import { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useForm } from "react-hook-form";
import { AuthContext } from "../AuthProvider/AuthProvider";
import { useAddNewPostMutation } from "@/redux/services/PostsApi/PostsApiSlice";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import PostPushNotification from "../PushNotification/PostPushNotification";
import { formats, modules } from "../utils/reactQuilConstants";
import { generateMetaImage } from "../utils/generateMetaImage";

const PostDataForm = () => {
  const { user } = useContext(AuthContext);
  const [message, setMessage] = useState("");
  const [sendPushNotificion, setSendPushNotification] = useState(false);
  const [details, setDetails] = useState("");
  const { handleSubmit, register } = useForm();
  const [addnew] = useAddNewPostMutation();
  //Event Handler
  const onSubmit = async (data) => {
    const createdBy = user?.displayName;
    const imageFile = { image: data.image[0] };
    const res = await axios.post(
      `https://api.imgbb.com/1/upload?key=f29b697f5f096645c6847c9c54f25070`,
      imageFile,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    const metaImage = await generateMetaImage(data.image[0], data?.advatrised);
    const formValues = {
      title: data.title,
      details,
      createdBy,
      image: res?.data?.data?.display_url,
      metaImage,
    };
    addnew(formValues)
      .unwrap()
      .then(async () => {
        setMessage("সফলভাবে সংযোজন করা হয়েছে।");
        setSendPushNotification(true);
      })
      .catch(() => {
        setMessage("দুঃখিত সংযোজন করা যায় নি।");
      });
  };
  return (
    <div className="max-w-7xl mx-auto  text-lg bg-gray-100 py-4">
      <div className="flex justify-center  items-center flex-col">
        <h1 className="text-gredent mt-2 mb-4">পোস্ট তৈরির ফর্ম </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="md:w-3/4 max-w-5xl">
          <div className="grid grid-y-6 space-y-12  px-4">
            <div className="my-1">
              <label htmlFor="title">পোস্টের টাইটেল</label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="title"
                {...register("title", { required: true })}
                placeholder="টাইটেল"
                required
              />
            </div>
            <div className="my-1">
              <label htmlFor="about">বিবারণ</label>
              <ReactQuill
                className="h-72 mb-12"
                theme="snow"
                value={details}
                onChange={setDetails}
                modules={modules}
                formats={formats}
              />
            </div>
            {/*  Image */}
            <div>
              <label htmlFor="mealImage">ছবি সংযোজন করুন</label>
              <input
                name="image"
                type="file"
                {...register("image", { required: true })}
                className="block w-full file-input mt-2 text-gray-700 bg-white border border-gray-400 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
              />
            </div>
            {message && (
              <div className="my-4 text-center text-red-600">
                <span>{message && message}</span>
              </div>
            )}

            {user &&
            user?.email &&
            user?.email === "rupashi.bangla.club@gmail.com" ? (
              <>
                <div className="my-1">
                  <label htmlFor="title">বিজ্ঞাপণের তথ্য লিখুন</label>
                  <input
                    className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    type="text"
                    name="advatrised"
                    {...register("advatrised")}
                    placeholder="বিজ্ঞাপন লিখুন"
                  />
                </div>
              </>
            ) : null}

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
      {sendPushNotificion && <PostPushNotification />}
    </div>
  );
};

export default isNotOnlyUser(PostDataForm);
