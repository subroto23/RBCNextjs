import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const bannerImageApi = createApi({
  reducerPath: "bannerImageApi",
  tagTypes: ["banners"],
  baseQuery: apiBaseQuery("/api/v1"),
  endpoints: (builder) => ({
    getAllBaners: builder.query({
      query: () => "/banners",
      providesTags: ["banners"],
    }),

    addBannerUrl: builder.mutation({
      query: (payload) => ({
        url: "/create-banner",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["banners"],
    }),

    bannerUrlDelete: builder.mutation({
      query: (id) => ({
        url: `/banners/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["banners"],
    }),
  }),
});

export const {
  useAddBannerUrlMutation,
  useGetAllBanersQuery,
  useBannerUrlDeleteMutation,
} = bannerImageApi;
