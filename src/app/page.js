import BottomBanner from "@/Components/Banner2/Banner2";
import HeaderSlider from "@/Components/HeaderSlider/HeaderSlider";
import FeaturesRbc from "@/Components/RbcFeatures/RbcFetures";

const page = () => {
  return (
    <div className="text-4xl">
      <HeaderSlider />
      <BottomBanner />
      <FeaturesRbc />
    </div>
  );
};

export default page;
