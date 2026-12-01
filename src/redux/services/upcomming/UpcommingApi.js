import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const UpcommingApi = createApi({
  reducerPath: "UpcommingApi",
  tagTypes: ["upcomming"],
  baseQuery: apiBaseQuery(""),
  endpoints: (builder) => ({
    getAllUpcomming: builder.query({
      query: () => "/events",
      providesTags: ["upcomming"],
    }),
  }),
});

export const { useGetAllUpcommingQuery } = UpcommingApi;
