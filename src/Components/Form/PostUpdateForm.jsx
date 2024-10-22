"use client";
import { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useForm } from "react-hook-form";
import {
  useGetIdBasedPostsQuery,
  usePostUpdateMutation,
} from "@/redux/services/PostsApi/PostsApiSlice";
import Swal from "sweetalert2";
import { Divider } from "@mui/material";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import { formats, modules } from "../utils/reactQuilConstants";
import LoadingSpenierWithoutNavbarAndTime from "../LoadingSpeiner/LoadingSpenierWithoutNavbarAndTime";
const PostDataUpdateForm = ({ id }) => {
  const { data = [], isLoading } = useGetIdBasedPostsQuery(id);
  const [details, setDetails] = useState(
    `${data?.payload?.allNews[0].details}`
  );
  const { handleSubmit, register } = useForm();
  const [postUpdate] = usePostUpdateMutation();
  //Event Handler
  const onSubmit = async (data) => {
    const formValues = {
      title: data.title,
      details,
      id,
    };
    postUpdate(formValues)
      .unwrap()
      .then(() => {
        Swal.fire("সফলভাবে আপডেট হয়েছে");
      });
  };
  if (isLoading) {
    return <LoadingSpenierWithoutNavbarAndTime />;
  }
  return (
    <div className="max-w-7xl mx-auto  text-lg bg-gray-100 py-4">
      <div className="flex justify-center  items-center flex-col">
        <h1 className="text-gredent mt-2 mb-4">পোস্ট আপডেট ফর্ম </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="md:w-3/4 max-w-5xl">
          <div className="grid grid-y-6 space-y-12  px-4">
            <div className="my-1">
              <label htmlFor="title">পোস্টের টাইটেল</label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="title"
                defaultValue={data?.payload?.allNews[0].title}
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
            <div className="my-1">
              <input
                className="btn btn-ghost text-white cursor-pointer hover:text-black bg-primary w-full"
                type="submit"
                value="আপডেট করুন"
              />
            </div>
          </div>
        </form>
      </div>
      <div className="mt-5">
        <Divider>পূর্বের বিবারণ</Divider>
        <div
          dangerouslySetInnerHTML={{
            __html: data?.payload?.allNews[0].details,
          }}
          className="px-2 text-xl leading-normal text-justify"
        ></div>
      </div>
    </div>
  );
};

export default isNotOnlyUser(PostDataUpdateForm);
