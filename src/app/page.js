import BottomBanner from "@/Components/Banner2/Banner2";
import HeaderSlider from "@/Components/HeaderSlider/HeaderSlider";
import { Posts } from "@/Components/Posts/Posts";
import FeaturesRbc from "@/Components/RbcFeatures/RbcFetures";
import UpCommingEvents from "../Components/UpcommingEvent/UpcommingEvent";

const page = () => {
  return (
    <div className="text-4xl">
      <HeaderSlider />
      <Posts />
      <UpCommingEvents />
      <BottomBanner />
      <FeaturesRbc />
    </div>
  );
};

export default page;
