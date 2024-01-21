import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const marqueApiData = createApi({
  reducerPath: "marqueApiData",
  baseQuery: fetchBaseQuery({ baseUrl: "https://rbc-server.vercel.app" }),
  endpoints: (builder) => ({
    getTitleMarquiApi: builder.query({
      query: () => "/title/heading",
    }),
    getEventseMarquiApi: builder.query({
      query: () => "/events",
    }),
  }),
});

export const { useGetTitleMarquiApiQuery, useGetEventseMarquiApiQuery } =
  marqueApiData;
