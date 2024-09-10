"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import moment from "moment";
import Image from "next/image";
import { useGetEventseMarquiApiQuery } from "@/redux/services/marqueApi/marqueApiSlice";
import TimerCountdown from "./TimeCounter";
import { useGetAllBanersQuery } from "@/redux/services/bannerImage/bannerImageSlice";
import LoadingSpenieer from "../LoadingSpeiner/Loading";
const HeaderSlider = () => {
  const { data: EventsDate = [], isLoading } = useGetEventseMarquiApiQuery();
  const { data: allBaners, isLoading: loader } = useGetAllBanersQuery();
  let eventsData;
  let eventTitle;
  if (isLoading || loader) {
    return (
      <>
        <div className="flex justify-center items-center h-[100vh]">
          <div
            aria-label="Loading..."
            role="status"
            className="flex items-center space-x-2"
          >
            <svg
              className="h-20 w-20 animate-spin stroke-gray-500"
              viewBox="0 0 256 256"
            >
              <line
                x1="128"
                y1="32"
                x2="128"
                y2="64"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="24"
              ></line>
              <line
                x1="195.9"
                y1="60.1"
                x2="173.3"
                y2="82.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="24"
              ></line>
              <line
                x1="224"
                y1="128"
                x2="192"
                y2="128"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="24"
              ></line>
              <line
                x1="195.9"
                y1="195.9"
                x2="173.3"
                y2="173.3"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="24"
              ></line>
              <line
                x1="128"
                y1="224"
                x2="128"
                y2="192"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="24"
              ></line>
              <line
                x1="60.1"
                y1="195.9"
                x2="82.7"
                y2="173.3"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="24"
              ></line>
              <line
                x1="32"
                y1="128"
                x2="64"
                y2="128"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="24"
              ></line>
              <line
                x1="60.1"
                y1="60.1"
                x2="82.7"
                y2="82.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="24"
              ></line>
            </svg>
            <span className="text-xl font-medium text-gray-500">
              অপেক্ষা করুন...
            </span>
          </div>
        </div>
      </>
    );
  }
  if (!isLoading && EventsDate) {
    const currentDate = moment().format().slice(0, 10);
    const EventDate = EventsDate?.payload?.event?.filter(
      (event) => event?.date > currentDate
    );
    const sortedEvent = EventDate?.sort(
      (a, b) => new Date(a?.date) - new Date(b?.date)
    );

    const date = sortedEvent && sortedEvent[0]?.date?.split("-");
    eventsData = date && `${date[1]}/${date[2]}/${date[0]}`;
    eventTitle = eventsData && sortedEvent[0]?.title;
  }
  return (
    <div className="relative">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
      >
        {allBaners?.map((bannerUrl) => {
          return (
            <SwiperSlide key={bannerUrl._id}>
              <Image
                src={bannerUrl?.url}
                width={1920}
                height={2024}
                className="object-cover w-full md:h-[100vh]"
                alt="Banner"
              />
            </SwiperSlide>
          );
        })}
      </Swiper>
      {/* {!isLoading && (
        <div className="md:absolute md:right-4 md:bottom-2 z-30 ">
          <div className=" bg-white  md:border-red-600 my-4 md:my-0  mx-auto border text-center">
            <span className="text-green-800 mt-2 font-bold text-sm md:text-xl">
              {eventTitle
                ? `${eventTitle} বাকি আর মাত্র `
                : "উৎসব খুজে পাওয়া যাচ্ছে না"}
            </span>
            <TimerCountdown eventsData={eventsData} />
          </div>
        </div>
      )} */}
    </div>
  );
};

export default HeaderSlider;
