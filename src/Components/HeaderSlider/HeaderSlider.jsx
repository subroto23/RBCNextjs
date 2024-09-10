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
    return <LoadingSpenieer />;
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
                className="object-cover w-full md:h-full"
                alt="Banner"
              />
            </SwiperSlide>
          );
        })}
      </Swiper>
      {!isLoading && (
        <div className="md:absolute md:right-4 md:bottom-2 z-30 ">
          <div className=" bg-white md:border-red-600 my-4 md:my-0  mx-auto border text-center">
            <span className="text-green-800 mt-2 font-bold text-sm md:text-xl">
              {eventTitle
                ? `${eventTitle} বাকি আর মাত্র `
                : "উৎসব খুজে পাওয়া যাচ্ছে না"}
            </span>
            <TimerCountdown eventsData={eventsData} />
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderSlider;
