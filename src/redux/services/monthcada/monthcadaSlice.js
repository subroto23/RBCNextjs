import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const rbcCadaApi = createApi({
  reducerPath: "rbcCadaApi ",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app",
  }),
  endpoints: (builder) => ({
    // getAllAdmin: builder.query({
    //   query: (id) => `api/news/${id}`,
    //   providesTags: ["Post"],
    // }),
    // getIdBasedPosts: builder.query({
    //   query: () => "/api/news/view",
    //   providesTags: ["Post"],
    // }),
    getuserRbcCada: builder.query({
      query: () => ({
        url: "api/month/cada/",
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      providesTags: ["rbcCadas"],
    }),

    addNewMonthCada: builder.mutation({
      query: (payload) => ({
        url: "/api/month/cada/create",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["rbcCadas"],
    }),
    // deletePosts: builder.mutation({
    //   query: (id) => ({
    //     url: `/api/news/${id}`,
    //     method: "DELETE",
    //     headers: {
    //       authorization: `Bearer ${localStorage.getItem("access_token")}`,
    //     },
    //   }),
    //   invalidatesTags: ["Post"],
    // }),
    // postUpdate: builder.mutation({
    //   query: (payload) => ({
    //     url: `/api/news/update/${payload.id}`,
    //     method: "PUT",
    //     body: payload,
    //     headers: {
    //       authorization: `Bearer ${localStorage.getItem("access_token")}`,
    //     },
    //   }),
    //   invalidatesTags: ["Post"],
    // }),
  }),
});

export const { useGetuserRbcCadaQuery, useAddNewMonthCadaMutation } =
  rbcCadaApi;
