"use client";
import { useGetTitleMarquiApiQuery, useMarqueeDeleteMutation } from "@/redux/services/marqueApi/marqueApiSlice";
import isAdmin from "@/middleware/isAdmin";
import ManageList from "@/Components/ui/ManageList";

const UserMarquee = () => {
  const { data, isLoading, isError } = useGetTitleMarquiApiQuery();
  const [deleteMarquee] = useMarqueeDeleteMutation();
  const items = (Array.isArray(data?.payload) ? data.payload : []).map((t, i) => ({
    id: t._id,
    title: t.title || "—",
    subtitle: i === 0 ? "পূজার প্রণামী পেজের শিরোনাম" : "নিচের স্ক্রলিং নিউজে দেখায়",
    editHref: `/dashboard/titleupdate/update/${t._id}`,
  }));
  return (
    <ManageList
      title="টাইটেলসমূহ"
      subtitle="প্রথম টাইটেলটি প্রণামী পেজের শিরোনাম, বাকিগুলো নিচের স্ক্রলিং নিউজে দেখায়।"
      createHref="/dashboard/content?tab=new-title"
      createLabel="নতুন টাইটেল"
      items={items}
      isLoading={isLoading}
      isError={isError}
      onDelete={(id) => deleteMarquee(id).unwrap()}
    />
  );
};

export default isAdmin(UserMarquee);
