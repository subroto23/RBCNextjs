import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const earnsApi = createApi({
  reducerPath: "earnsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app/api/v1/earns",
  }),
  endpoints: (builder) => ({
    getAllEarns: builder.query({
      query: (payload) => `/?search=${payload}`,
      providesTags: ["Earns"],
    }),

    getSingleEarns: builder.query({
      query: (id) => `/${id}`,
      providesTags: ["Earns"],
    }),

    addNewEarns: builder.mutation({
      query: (payload) => ({
        url: "/create-earns",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Earns"],
    }),
    deleteEarns: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Earns"],
    }),
    EarnsUpdate: builder.mutation({
      query: (payload) => ({
        url: `/update`,
        method: "PATCH",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Earns"],
    }),
  }),
});

export const {
  useGetAllEarnsQuery,
  useGetSingleEarnsQuery,
  useAddNewEarnsMutation,
  useEarnsUpdateMutation,
  useDeleteEarnsMutation,
} = earnsApi;
