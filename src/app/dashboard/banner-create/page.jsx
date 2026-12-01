import { redirect } from "next/navigation";

const page = () => redirect("/dashboard/settings?tab=banners");

export default page;
