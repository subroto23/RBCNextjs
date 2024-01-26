import PostDataUpdateForm from "@/Components/Form/PostUpdateForm";
import React from "react";

const page = ({ params }) => {
  return (
    <div>
      <PostDataUpdateForm id={params.id} />
    </div>
  );
};

export default page;
