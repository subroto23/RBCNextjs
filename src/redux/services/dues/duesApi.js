import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const duesApi = createApi({
  reducerPath: "duesApi",
  baseQuery: apiBaseQuery("/due/details"),
  tagTypes: ["Dues", "DueHistory"],
  endpoints: (builder) => ({
    getAllDues: builder.query({
      query: () => "/",
      providesTags: ["Dues"],
    }),
    getIdBasedDues: builder.query({
      query: (id) => `/${id}`,
      providesTags: (r, e, id) => [{ type: "Dues", id }],
    }),
    getDueTransactions: builder.query({
      query: (id) => `/${id}/transactions`,
      providesTags: (r, e, id) => [{ type: "DueHistory", id }],
    }),
    createDues: builder.mutation({
      query: (payload) => ({ url: "/create", method: "POST", body: payload }),
      invalidatesTags: ["Dues"],
    }),
    // { id, type: "deposit" | "give" | "withdraw", amount, note, date }
    addDueTransaction: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/${id}/transactions`, method: "POST", body }),
      invalidatesTags: (r, e, { id }) => ["Dues", { type: "Dues", id }, { type: "DueHistory", id }],
    }),
    reverseDueTransaction: builder.mutation({
      query: ({ id, txId }) => ({ url: `/${id}/transactions/${txId}/reverse`, method: "POST" }),
      invalidatesTags: (r, e, { id }) => ["Dues", { type: "Dues", id }, { type: "DueHistory", id }],
    }),
    updateDueValue: builder.mutation({
      query: (payload) => ({ url: `/update/${payload?.id}`, method: "PUT", body: payload }),
      invalidatesTags: (r, e, { id }) => ["Dues", { type: "Dues", id }, { type: "DueHistory", id }],
    }),
    deleteDues: builder.mutation({
      query: (id) => ({ url: `/${id}`, method: "DELETE" }),
      invalidatesTags: ["Dues"],
    }),
  }),
});

export const {
  useGetAllDuesQuery,
  useGetIdBasedDuesQuery,
  useGetDueTransactionsQuery,
  useCreateDuesMutation,
  useAddDueTransactionMutation,
  useReverseDueTransactionMutation,
  useUpdateDueValueMutation,
  useDeleteDuesMutation,
} = duesApi;
