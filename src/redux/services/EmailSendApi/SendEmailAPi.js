import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const sendEmailApi = createApi({
  reducerPath: "sendEmailApi",
  tagTypes: ["smsSendEvents"],
  baseQuery: apiBaseQuery("/api/v1/sms"),
  endpoints: (builder) => ({
    postEventsSms: builder.mutation({
      query: (payload) => ({
        url: "/events",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["smsSendEvents"],
    }),
    //Auto Events Sms
    autoEventsSms: builder.mutation({
      query: (payload) => ({
        url: "/events/auto",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["smsSendEvents"],
    }),

    postMonthDueSms: builder.mutation({
      query: (payload) => ({
        url: "/month-cada/due",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["smsSendEvents"],
    }),

    //Auto Sms Send Due
    autometicMonthDueSms: builder.mutation({
      query: (payload) => ({
        url: "/month-cada/auto",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["smsSendEvents"],
    }),
  }),
});

export const {
  usePostEventsSmsMutation,
  usePostMonthDueSmsMutation,
  useAutometicMonthDueSmsMutation,
  useAutoEventsSmsMutation,
} = sendEmailApi;
