import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const appsBottomBannerApi = createApi({
  reducerPath: "appsBottomBannerApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app/api/v1/bottom-banners",
  }),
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
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["bottomBanners"],
    }),

    appsBottombannerUrlDelete: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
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
