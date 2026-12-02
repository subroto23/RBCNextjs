import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const postApi = createApi({
  reducerPath: "postApi",
  tagTypes: ["Post"],
  baseQuery: apiBaseQuery(""),
  endpoints: (builder) => ({
    getAllPosts: builder.query({
      query: (id) => `api/news/${id}`,
      providesTags: ["Post"],
    }),
    // One post by id (the edit page). It used to load the whole list, so every
    // edit opened the first post.
    getIdBasedPosts: builder.query({
      query: (id) => `/api/news/${encodeURIComponent(id)}`,
      providesTags: (result, error, id) => [{ type: "Post", id }],
    }),
    getUserPosts: builder.query({
      query: () => ({
        url: "/api/news/user/posts",
        method: "GET",
      }),
      providesTags: ["Post"],
    }),

    addNewPost: builder.mutation({
      query: (payload) => ({
        url: "/api/news/create",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Post"],
    }),
    deletePosts: builder.mutation({
      query: (id) => ({
        url: `/api/news/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Post"],
    }),
    postUpdate: builder.mutation({
      query: (payload) => ({
        url: `/api/news/update/${payload.id}`,
        method: "PUT",
        body: payload,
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
