import BottomBanner from "@/Components/Banner2/Banner2";
import HeaderSlider from "@/Components/HeaderSlider/HeaderSlider";
import { Posts } from "@/Components/Posts/Posts";
import FeaturesRbc from "@/Components/RbcFeatures/RbcFetures";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";
import MessigingPushNotification from "@/Components/utils/messiging";

const page = () => {
  return (
    <>
      <MessigingPushNotification />
      <DateTimeHtml />
      <Navbar />
      <div>
        <HeaderSlider />
        <Posts />
        <BottomBanner />
        <FeaturesRbc />
      </div>
      <Footer />
    </>
  );
};

export default page;
