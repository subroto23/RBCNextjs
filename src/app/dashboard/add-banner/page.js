import BannerForm from "@/Components/BannerForm/BannerForm";
import AppsTopBanner from "@/Components/BannerForm/appsTopBanner/AddAppsTopBanner";
import AppsBottomBanner from "@/Components/BannerForm/appsBottomBanner/AddBottomBanner";

const page = () => {
  return (
    <div>
      <BannerForm />
      <AppsTopBanner />
      <AppsBottomBanner />
    </div>
  );
};

export default page;
