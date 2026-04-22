"use client";
import {
  useGetEventseMarquiApiQuery,
  useGetTitleMarquiApiQuery,
} from "@/redux/services/marqueApi/marqueApiSlice";
import moment from "moment";
import Marquee from "react-fast-marquee";
const Marque = () => {
  const { data: titleLists = [], isLoading } = useGetTitleMarquiApiQuery();
  const { data: allEvents = [], isLoading: loading } =
    useGetEventseMarquiApiQuery();
  const currentDate = moment().format("YYYY-MM-DD");
  const events = allEvents?.payload?.event.filter(
    (data) => data?.date?.slice(0, 10) === currentDate.slice(0, 10)
  );
  if (isLoading) {
    return;
  }
  return (
    <div className="fixed bottom-0 z-10 bg-white text-gray-400 w-full">
      {loading ? (
        <span className="loading loading-spinner text-success"></span>
      ) : (
        <div className="py-1 flex gap-x-2">
          <Marquee>
            {titleLists?.payload?.slice(1)?.map((data) => {
              return (
                <div key={data._id} className="mr-8 text-blue-500">
                  <span className="text-red-600 mx-1 font-bold animate-ping">
                    <span className="loading loading-ring loading-sm"></span>
                  </span>
                  {data?.title}
                </div>
              );
            })}
            {events &&
              events?.map((data) => {
                return (
                  <div key={data._id} className="mr-8">
                    <span className="text-red-600 mx-1 font-bold animate-ping">
                      *Live
                    </span>
                    আজ {data?.title}
                  </div>
                );
              })}
          </Marquee>
        </div>
      )}
    </div>
  );
};

export default Marque;
