import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const eventApi = createApi({
  reducerPath: "eventApi",
  tagTypes: ["events"],
  baseQuery: apiBaseQuery(""),
  endpoints: (builder) => ({
    getUserEvents: builder.query({
      query: () => ({
        url: "/events/user/event",
        method: "GET",
      }),
      providesTags: ["events"],
    }),

    addEventPost: builder.mutation({
      query: (payload) => ({
        url: "/events/create",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["events"],
    }),

    deleteUserEventS: builder.mutation({
      query: (id) => ({
        url: `/events/delete/${id}`,
        method: "DELETE",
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
