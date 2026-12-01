"use client";
import { useDeletePostsMutation, useGetUserPostsQuery } from "@/redux/services/PostsApi/PostsApiSlice";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import ManageList from "@/Components/ui/ManageList";
import { bnDate } from "@/Components/ui/format";

const UsersAllPostsData = () => {
  const { data, isLoading, isError } = useGetUserPostsQuery();
  const [deletePost] = useDeletePostsMutation();
  const items = (Array.isArray(data) ? data : []).map((p) => ({
    id: p._id,
    title: p.title || "শিরোনামহীন",
    subtitle: [bnDate(p.date || p.createdAt), p.createdBy].filter(Boolean).join(" · "),
    image: p.image || "",
    editHref: `/dashboard/${p._id}`,
    viewHref: `/post/view/${p._id}`,
  }));
  return (
    <ManageList
      title="পোস্টসমূহ"
      subtitle="আপনার যুক্ত করা সংবাদ ও পোস্ট"
      createHref="/dashboard/content?tab=new-post"
      createLabel="নতুন পোস্ট"
      items={items}
      isLoading={isLoading}
      isError={isError}
      onDelete={(id) => deletePost(id).unwrap()}
      emptyText="আপনি এখনো কোনো পোস্ট করেননি"
    />
  );
};

export default isNotOnlyUser(UsersAllPostsData);
