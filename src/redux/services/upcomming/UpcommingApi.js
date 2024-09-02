import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const UpcommingApi = createApi({
  reducerPath: "UpcommingApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app",
  }),
  endpoints: (builder) => ({
    getAllUpcomming: builder.query({
      query: () => "/events",
      providesTags: ["upcomming"],
    }),
  }),
});

export const { useGetAllUpcommingQuery } = UpcommingApi;
