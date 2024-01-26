"use client";

import {
  useGetIdBasedCadaQuery,
  usePujaCadaUpdateMutation,
} from "@/redux/services/pujaCada/PujaCadaSlice";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import isAdminOrModerator from "@/middleware/isAdminOrModerator";
const CadaUpdateForm = ({ id }) => {
  const { data: cadaDetails } = useGetIdBasedCadaQuery(id);
  const router = useRouter();
  const [cadaUpdated] = usePujaCadaUpdateMutation();
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const fixedTk = form.get("fixedTk");
    const payTk = form.get("payTk");
    const formValues = {
      id,
      name,
      fixedTk,
      payTk,
    };
    cadaUpdated(formValues)
      .unwrap()
      .then(() => {
        Swal.fire("চাঁদা আপডেট করা হয়েছে");
        e.target.reset();
        router.push("/dashboard/useralllcada");
      });
  };
  return (
    <div className=" max-w-7xl mx-auto bg-gray-100 py-4">
      <div className="space-y-8">
        <h1 className="text-gredent mt-2 mb-4">চাঁদা আপডেট ফর্ম</h1>
        <form onSubmit={handleSubmit}>
          <div className="px-4">
            <div className="my-1">
              <label htmlFor="name">চাঁদা প্রদানকারীর নাম</label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="text"
                name="name"
                defaultValue={cadaDetails?.payload?.name}
              />
            </div>
            <div className="my-1">
              <label htmlFor="fixedTk">ধার্যকৃত অর্থের পরিমাণ</label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="number"
                name="fixedTk"
                defaultValue={cadaDetails?.payload?.fixedTk}
              />
            </div>
            <div className="my-1">
              <label htmlFor="payTk">নতুন প্রদানকৃত অর্থ ইংরেজিতে</label>
              <input
                className="block w-full px-4 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                type="number"
                name="payTk"
              />
              <strong className="text-center text-sm text-red-400 mt-3">
                পূর্বে প্রদান করেছেন {cadaDetails?.payload?.paidTk} /=
              </strong>
            </div>
            <div className="my-1">
              <input
                className="btn-gredient my-6"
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

export default isAdminOrModerator(CadaUpdateForm);
