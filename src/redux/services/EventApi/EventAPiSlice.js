import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const eventApi = createApi({
  reducerPath: "eventApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app",
  }),
  endpoints: (builder) => ({
    getUserEvents: builder.query({
      query: () => ({
        url: "/events/user/event",
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      providesTags: ["events"],
    }),

    addEventPost: builder.mutation({
      query: (payload) => ({
        url: "/events/create",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["events"],
    }),

    deleteUserEventS: builder.mutation({
      query: (id) => ({
        url: `/events/delete/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["events"],
    }),
  }),
});

export const {
  useGetUserEventsQuery,
  useAddEventPostMutation,
  useDeleteUserEventSMutation,
} = eventApi;
