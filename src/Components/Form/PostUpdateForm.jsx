"use client";
import { useGetIdBasedPostsQuery, usePostUpdateMutation } from "@/redux/services/PostsApi/PostsApiSlice";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import LoadingSpenieer from "../LoadingSpeiner/Loading";
import EmptyState from "../ui/EmptyState";
import PostEditor from "./PostEditor";

const PostDataUpdateForm = ({ id }) => {
  const { data, isLoading, isError } = useGetIdBasedPostsQuery(id);
  const [postUpdate] = usePostUpdateMutation();
  if (isLoading) return <LoadingSpenieer />;
  const post = data?.payload?.newsDetails;
  // Guard against a stale response for a different post.
  const matches = post && String(post._id) === String(id);
  if (isError || !matches) {
    return (
      <div className="page-shell">
        <EmptyState title="পোস্টটি পাওয়া যায়নি" />
      </div>
    );
  }
  // The editor mounts only after the post has loaded, so it starts with the real text.
  return (
    <PostEditor
      key={post._id}
      mode="edit"
      initial={{ id, title: post.title, details: post.details, image: post.image }}
      onSave={(payload) => postUpdate({ ...payload, id }).unwrap()}
    />
  );
};

export default isNotOnlyUser(PostDataUpdateForm);
