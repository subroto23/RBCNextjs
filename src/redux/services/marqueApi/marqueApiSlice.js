import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const marqueApiData = createApi({
  reducerPath: "marqueApiData",
  tagTypes: ["events", "marquee"],
  baseQuery: apiBaseQuery(""),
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
      }),
      invalidatesTags: ["marquee"],
    }),
    addMarquee: builder.mutation({
      query: (payload) => ({
        url: "/title/heading/create",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["marquee"],
    }),
    marqueeDelete: builder.mutation({
      query: (id) => ({
        url: `/title/heading/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["marquee"],
    }),
    marqueeUpdate: builder.mutation({
      query: (payload) => ({
        url: `/title/heading/update/${payload.id}`,
        method: "PUT",
        body: payload,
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
