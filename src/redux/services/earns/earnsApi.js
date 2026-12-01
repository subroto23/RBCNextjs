import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const earnsApi = createApi({
  reducerPath: "earnsApi",
  tagTypes: ["Earns"],
  baseQuery: apiBaseQuery("/api/v1/earns"),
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
      }),
      invalidatesTags: ["Earns"],
    }),
    deleteEarns: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Earns"],
    }),
    EarnsUpdate: builder.mutation({
      query: (payload) => ({
        url: `/update`,
        method: "PATCH",
        body: payload,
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
