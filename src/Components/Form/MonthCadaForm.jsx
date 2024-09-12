"use client";

import isAdmin from "@/middleware/isAdmin";
import { useGetAllUsersQuery } from "@/redux/services/authUser/authUserSlice";
import { useAddNewMonthCadaMutation } from "@/redux/services/monthcada/monthcadaSlice";
import { useState } from "react";
import Swal from "sweetalert2";

const MonthCadaForm = () => {
  const [sender, setSender] = useState("");
  const [perValue, setPerValue] = useState(50);
  const { data } = useGetAllUsersQuery();
  const [addmonthCada] = useAddNewMonthCadaMutation();
  const rbcMembers = data?.filter((member) => {
    const res =
      member.role === "rbc" ||
      member.role === "moderator" ||
      member.role === "admin";
    return res;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const payValue = e.target.paied.value || 0;
    const discountData = e.target.discountValue.value || 0;
    const pay = payValue > 10 && Math.floor(payValue / Number(perValue));
    const discount =
      discountData > 10 && Math.floor(discountData / Number(perValue));
    const postDatas = {
      pay: pay || 0,
      discount: discount || 0,
      email: sender,
      perValue,
    };
    addmonthCada(postDatas)
      .unwrap()
      .then(() => {
        Swal.fire("চাঁদা আপডেট হয়েছে");
        e.target.reset();
      });
  };
  return (
    <div>
      <h1 className="text-xl text-center mt-12 font-bold">
        মাসিক চাঁদা তৈরির ফর্ম
      </h1>
      <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto my-12">
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              প্রদানকারীর নাম পছন্দ করুন
            </label>
            <select
              onChange={(e) => setSender(e.target.value)}
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            >
              <option>নাম পছন্দ করুন</option>
              {rbcMembers?.map((val) => {
                return (
                  <option key={val._id} value={val.email}>
                    {val?.name}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="w-full md:w-1/2  px-3 mb-6 md:mb-0 space-y-6">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-first-name"
            >
              প্রতি মাসের অর্থের পরিমাণ পছন্দ করুন
            </label>
            <select
              onChange={(e) => setPerValue(e.target.value)}
              className="appearance-none text-center block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              required
            >
              <option value="50">50</option>
              <option value="100">100</option>
              <option value="150">150</option>
              <option value="200">200</option>
            </select>
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-password"
            >
              মাসিক চাঁদার পরিমাণ
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-password"
              type="text"
              name="paied"
              placeholder="অর্থের পরিমান লিখুন"
            />
          </div>
          <div className="w-full px-3 mt-6">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              for="grid-password"
            >
              যদি কোনো অর্থ ছাড় দেওয়া হয় তার পরিমাণ
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-password"
              type="text"
              name="discountValue"
              placeholder="অর্থের পরিমান লিখুন"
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

export default isAdmin(MonthCadaForm);
