import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const SpendsApi = createApi({
  reducerPath: "SpendsApi",
  tagTypes: ["Spends"],
  baseQuery: apiBaseQuery("/api/v1/spends"),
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
      }),
      invalidatesTags: ["Spends"],
    }),
    deleteSpends: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Spends"],
    }),
    SpendsUpdate: builder.mutation({
      query: (payload) => ({
        url: `/update`,
        method: "PATCH",
        body: payload,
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
