import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const bannerImageApi = createApi({
  reducerPath: "bannerImageApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app/api/v1",
  }),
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
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["banners"],
    }),

    bannerUrlDelete: builder.mutation({
      query: (id) => ({
        url: `/banners/delete/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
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
