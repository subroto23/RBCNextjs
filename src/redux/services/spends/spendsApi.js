import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const SpendsApi = createApi({
  reducerPath: "SpendsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app/api/v1/spends",
  }),
  endpoints: (builder) => ({
    getAllSpends: builder.query({
      query: (payload) => `/?search=${payload}`,
      providesTags: ["Spends"],
    }),

    getSingleSpends: builder.query({
      query: (id) => `/${id}`,
      providesTags: ["Spends"],
    }),

    addNewSpends: builder.mutation({
      query: (payload) => ({
        url: "/create-spends",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Spends"],
    }),
    deleteSpends: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Spends"],
    }),
    SpendsUpdate: builder.mutation({
      query: (payload) => ({
        url: `/update`,
        method: "PATCH",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Spends"],
    }),
  }),
});

export const {
  useGetAllSpendsQuery,
  useGetSingleSpendsQuery,
  useAddNewSpendsMutation,
  useSpendsUpdateMutation,
  useDeleteSpendsMutation,
} = SpendsApi;
