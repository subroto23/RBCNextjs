"use client";
import { usePostEventsSmsMutation } from "@/redux/services/EmailSendApi/SendEmailAPi";

const EventsComponents = () => {
  const [postEvents] = usePostEventsSmsMutation();
  const handleSubmitEventsData = (e) => {
    e.preventDefault();
    const eventDetails = e.target.EventemailDetails.value;
    postEvents({ text: eventDetails })
      .unwrap()
      .then(() => console.log("Sending Success"));
  };
  return (
    <div className="md:p-4 p-1 text-justify border px-2">
      <h1 className="text-center font-bold py-3">
        উৎসবের ই-মেইল সেন্ড করুন সকলকে
      </h1>
      <div>
        <form
          onSubmit={handleSubmitEventsData}
          className="md:w-3/4 max-w-5xl mx-auto"
        >
          <div className="grid grid-y-6 space-y-12  px-4">
            <div>
              <textarea
                className="block w-full px-4 rounded-md border-0 p-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 h-56"
                type="text"
                name="EventemailDetails"
                placeholder="ইমেইল লিখুন"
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

export default EventsComponents;
