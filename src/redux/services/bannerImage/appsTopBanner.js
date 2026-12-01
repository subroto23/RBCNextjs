import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const appsTopBannerApi = createApi({
  reducerPath: "appsTopBannerApi",
  tagTypes: ["topbanners"],
  baseQuery: apiBaseQuery("/api/v1/top-banners"),
  endpoints: (builder) => ({
    getAllAppsBaners: builder.query({
      query: () => "/",
      providesTags: ["topbanners"],
    }),

    addTopAppsBanner: builder.mutation({
      query: (payload) => ({
        url: "/",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["topbanners"],
    }),

    appsTopbannerUrlDelete: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["topbanners"],
    }),
  }),
});

export const {
  useAddTopAppsBannerMutation,
  useGetAllAppsBanersQuery,
  useAppsTopbannerUrlDeleteMutation,
} = appsTopBannerApi;
