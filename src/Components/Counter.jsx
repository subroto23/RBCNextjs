"use client";
import { useGetAllCommentsQuery } from "../redux/services/PostsApi/PostsApiSlice";

const Counter = () => {
  const { data, error, isLoading } = useGetAllCommentsQuery();
  console.log(data);
  return <div>Hellow</div>;
};

export default Counter;
