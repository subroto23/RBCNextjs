"use client";
import { useAddNewPostMutation } from "@/redux/services/PostsApi/PostsApiSlice";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import PostEditor from "./PostEditor";

const PostDataForm = () => {
  const [addNew] = useAddNewPostMutation();
  return <PostEditor mode="create" onSave={(payload) => addNew(payload).unwrap()} />;
};

export default isNotOnlyUser(PostDataForm);
