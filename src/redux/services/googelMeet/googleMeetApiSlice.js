import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const googleMeetApi = createApi({
  reducerPath: "googleMeetApi",
  tagTypes: ["GoogleMeet"],
  baseQuery: apiBaseQuery(""),
  endpoints: (builder) => ({
    getMeetUrl: builder.query({
      query: () => "/api/v1/google-meet",
      providesTags: ["GoogleMeet"],
    }),

    addMeetLink: builder.mutation({
      query: (payload) => ({
        url: "/api/v1/google-meet",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["GoogleMeet"],
    }),
  }),
});

export const {
  useGetMeetUrlQuery,
  useAddMeetLinkMutation
} = googleMeetApi;
