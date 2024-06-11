import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const sendEmailApi = createApi({
  reducerPath: "sendEmailApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app/api/v1/sms",
  }),
  endpoints: (builder) => ({
    postEventsSms: builder.mutation({
      query: (payload) => ({
        url: "/events",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["smsSendEvents"],
    }),
    //Auto Events Sms
    autoEventsSms: builder.mutation({
      query: (payload) => ({
        url: "/events/auto",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["smsSendEvents"],
    }),

    postMonthDueSms: builder.mutation({
      query: (payload) => ({
        url: "/month-cada/due",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["smsSendEvents"],
    }),

    //Auto Sms Send Due
    autometicMonthDueSms: builder.mutation({
      query: (payload) => ({
        url: "/month-cada/auto",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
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
