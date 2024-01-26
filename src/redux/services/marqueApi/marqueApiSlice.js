import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const marqueApiData = createApi({
  reducerPath: "marqueApiData",
  baseQuery: fetchBaseQuery({ baseUrl: "https://rbc-server.vercel.app" }),
  endpoints: (builder) => ({
    getTitleMarquiApi: builder.query({
      query: () => "/title/heading",
      providesTags: ["marquee"],
    }),
    getEventseMarquiApi: builder.query({
      query: () => "/events",
      providesTags: ["events"],
    }),
    marqueeIdBased: builder.query({
      query: (id) => ({
        url: `/title/heading/${id}`,
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["marquee"],
    }),
    addMarquee: builder.mutation({
      query: (payload) => ({
        url: "/title/heading/create",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["marquee"],
    }),
    marqueeDelete: builder.mutation({
      query: (id) => ({
        url: `/title/heading/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["marquee"],
    }),
    marqueeUpdate: builder.mutation({
      query: (payload) => ({
        url: `/title/heading/update/${payload.id}`,
        method: "PUT",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["marquee"],
    }),
  }),
});

export const {
  useGetTitleMarquiApiQuery,
  useGetEventseMarquiApiQuery,
  useMarqueeIdBasedQuery,
  useAddMarqueeMutation,
  useMarqueeDeleteMutation,
  useMarqueeUpdateMutation,
} = marqueApiData;
