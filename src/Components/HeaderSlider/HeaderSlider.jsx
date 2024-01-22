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
const HeaderSlider = () => {
  const { data: EventsDate = [], isLoading } = useGetEventseMarquiApiQuery();
  if (isLoading) {
    return <span className="loading loading-infinity loading-lg"></span>;
  }
  const currentDate = moment().format().slice(0, 10);
  const EventDate = EventsDate?.payload?.event.filter(
    (event) => event?.date > currentDate
  );
  const sortedEvent = EventDate?.sort(
    (a, b) => new Date(a?.date) - new Date(b?.date)
  );
  const date = sortedEvent[0]?.date?.split("-");
  const eventsData = `${date[1]}/${date[2]}/${date[0]}`;
  const eventTitle = sortedEvent[0]?.title;

  return (
    <div data-aos="zoom-in" className="relative">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
      >
        {}
        <SwiperSlide>
          <Image
            src="https://i.ibb.co/q9NcNDL/pngtree-subho-deepavali-bangla-lettering-with-diwali-lamp-illustration-png-image-3974189-png.jpg"
            width={1920}
            height={2024}
            alt="Banner"
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src="https://i.ibb.co/q9NcNDL/pngtree-subho-deepavali-bangla-lettering-with-diwali-lamp-illustration-png-image-3974189-png.jpg"
            width={1920}
            height={2024}
            alt="Banner"
          />
        </SwiperSlide>
      </Swiper>
      {/* {isLoading ? (
        ""
      ) : (
        <div className="md:absolute md:right-4 md:bottom-2 z-30 ">
          <div className=" bg-white md:border-red-600 my-4 md:my-0  mx-auto border text-center">
            <span className="text-green-800 mt-2 font-bold text-sm md:text-xl">
              {`${eventTitle}`} বাকি আর মাত্র
            </span>
            <TimerCountdown eventsData={eventsData} />
          </div>
        </div>
      )} */}
    </div>
  );
};

export default HeaderSlider;
