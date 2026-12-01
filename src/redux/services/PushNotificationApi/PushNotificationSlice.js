import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const pushNotificationApi = createApi({
  reducerPath: "pushNotificationApi",
  tagTypes: ["Post"],
  baseQuery: apiBaseQuery(""),
  endpoints: (builder) => ({
    getLastPosts: builder.query({
      query: () => ({
        url: "/api/news/view",
        method: "GET",
      }),
      providesTags: ["Post"],
    }),

    getAllTokens: builder.query({
      query: () => ({
        url: "/api/v1/device/token",
        method: "GET",
      }),
      providesTags: ["Post"],
    }),
  }),
});

export const { useGetLastPostsQuery, useGetAllTokensQuery } =
  pushNotificationApi;
