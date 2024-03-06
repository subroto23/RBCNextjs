"use client";

import { usePostMonthDueSmsMutation } from "@/redux/services/EmailSendApi/SendEmailAPi";

const MonthDuesComponents = () => {
  const [postMonthDuesEmail] = usePostMonthDueSmsMutation();
  const handleSubmitMonthDues = (e) => {
    e.preventDefault();
    const monthDuesDetails = e.target.monthDuesData.value;
    postMonthDuesEmail({ text: monthDuesDetails })
      .unwrap()
      .then((res) => console.log(res?.data?.message));
  };
  return (
    <div className="md:p-4 p-1 text-justify border px-2 my-8">
      <h1 className="text-center font-bold py-3">
        মাসিক চাঁদা বকেয়ার ই-মেইল সেন্ড করুন
      </h1>
      <div>
        <form
          onSubmit={handleSubmitMonthDues}
          className="md:w-3/4 max-w-5xl mx-auto"
        >
          <div className="grid grid-y-6 space-y-12  px-4">
            <div>
              <textarea
                className="block w-full px-4 rounded-md border-0 p-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 h-56"
                type="text"
                name="monthDuesData"
                placeholder="মাসিক চাঁদা সম্পর্কিত বিবারণ লিখুন"
              ></textarea>
            </div>
            <div>
              <input
                className="btn btn-ghost text-white cursor-pointer hover:text-black bg-primary w-full"
                type="submit"
                value="ইমেইল করুন"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MonthDuesComponents;
