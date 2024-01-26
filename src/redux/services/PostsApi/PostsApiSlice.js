import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const postApi = createApi({
  reducerPath: "postApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app",
  }),
  endpoints: (builder) => ({
    getAllPosts: builder.query({
      query: (id) => `api/news/${id}`,
      providesTags: ["Post"],
    }),
    getIdBasedPosts: builder.query({
      query: () => "/api/news/view",
      providesTags: ["Post"],
    }),
    getUserPosts: builder.query({
      query: () => ({
        url: "/api/news/user/posts",
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      providesTags: ["Post"],
    }),

    addNewPost: builder.mutation({
      query: (payload) => ({
        url: "/api/news/create",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Post"],
    }),
    deletePosts: builder.mutation({
      query: (id) => ({
        url: `/api/news/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Post"],
    }),
    postUpdate: builder.mutation({
      query: (payload) => ({
        url: `/api/news/update/${payload.id}`,
        method: "PUT",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Post"],
    }),
  }),
});

export const {
  useGetAllPostsQuery,
  useGetIdBasedPostsQuery,
  useGetUserPostsQuery,
  useAddNewPostMutation,
  usePostUpdateMutation,
  useDeletePostsMutation,
} = postApi;
