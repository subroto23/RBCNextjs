import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const appsTopBannerApi = createApi({
  reducerPath: "appsTopBannerApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app/api/v1/top-banners",
  }),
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
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["topbanners"],
    }),

    appsTopbannerUrlDelete: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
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
