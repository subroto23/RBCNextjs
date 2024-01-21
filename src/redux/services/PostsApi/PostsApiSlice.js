import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const postApi = createApi({
  reducerPath: "postApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app",
  }),
  endpoints: (builder) => ({
    getAllPosts: builder.query({
      query: () => "/api/news/view",
    }),
  }),
});

export const { useGetAllPostsQuery } = postApi;
