import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const pushNotificationApi = createApi({
  reducerPath: "pushNotificationApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app",
  }),
  endpoints: (builder) => ({
    getLastPosts: builder.query({
      query: () => ({
        url: "/api/news/view",
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      providesTags: ["Post"],
    }),

    getAllTokens: builder.query({
      query: () => ({
        url: "/api/v1/device/token",
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      providesTags: ["Post"],
    }),
  }),
});

export const { useGetLastPostsQuery, useGetAllTokensQuery } =
  pushNotificationApi;
