import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const googleMeetApi = createApi({
  reducerPath: "googleMeetApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://rbc-server.vercel.app" }),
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
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["GoogleMeet"],
    }),
  }),
});

export const {
  useGetMeetUrlQuery,
  useAddMeetLinkMutation
} = googleMeetApi;
