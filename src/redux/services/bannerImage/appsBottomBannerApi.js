import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const appsBottomBannerApi = createApi({
  reducerPath: "appsBottomBannerApi",
  tagTypes: ["bottomBanners"],
  baseQuery: apiBaseQuery("/api/v1/bottom-banners"),
  endpoints: (builder) => ({
    getAllBottomAppsBaners: builder.query({
      query: () => "/",
      providesTags: ["bottomBanners"],
    }),

    addBottomAppsBanner: builder.mutation({
      query: (payload) => ({
        url: "/",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["bottomBanners"],
    }),

    appsBottombannerUrlDelete: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["bottomBanners"],
    }),
  }),
});

export const {
  useGetAllBottomAppsBanersQuery,
  useAddBottomAppsBannerMutation,
  useAppsBottombannerUrlDeleteMutation,
} = appsBottomBannerApi;
