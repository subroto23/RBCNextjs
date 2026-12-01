import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";
import { earnsApi } from "@/redux/services/earns/earnsApi";

// A chanda payment may also add a row to the income table, so refresh it too.
const refreshEarns = async (arg, { dispatch, queryFulfilled }) => {
  try {
    await queryFulfilled;
    dispatch(earnsApi.util.invalidateTags(["Earns"]));
  } catch {
    /* the component shows the error */
  }
};

export const pujaCada = createApi({
  reducerPath: "pujaCada",
  baseQuery: apiBaseQuery(""),
  tagTypes: ["cada", "cadaHistory"],
  endpoints: (builder) => ({
    getUserPujaCada: builder.query({
      query: () => "/cada/details",
      providesTags: ["cada"],
    }),
    getIdBasedCada: builder.query({
      query: (id) => `/cada/details/${id}`,
      providesTags: (r, e, id) => [{ type: "cada", id }],
    }),
    getCadaPayments: builder.query({
      query: (id) => `/cada/details/${id}/payments`,
      providesTags: (r, e, id) => [{ type: "cadaHistory", id }],
    }),
    addPujaCada: builder.mutation({
      query: (payload) => ({ url: "/cada/details/create", method: "POST", body: payload }),
      invalidatesTags: ["cada"],
      onQueryStarted: refreshEarns,
    }),
    // { id, amount, note, date, addToIncome, category }
    addCadaPayment: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/cada/details/${id}/payments`, method: "POST", body }),
      invalidatesTags: (r, e, { id }) => ["cada", { type: "cada", id }, { type: "cadaHistory", id }],
      onQueryStarted: refreshEarns,
    }),
    pujaCadaUpdate: builder.mutation({
      query: (payload) => ({ url: `/cada/details/update/${payload.id}`, method: "PATCH", body: payload }),
      invalidatesTags: (r, e, { id }) => ["cada", { type: "cada", id }, { type: "cadaHistory", id }],
      onQueryStarted: refreshEarns,
    }),
    deletePujaCada: builder.mutation({
      query: (id) => ({ url: `/cada/details/${id}`, method: "DELETE" }),
      invalidatesTags: ["cada"],
    }),
  }),
});

export const {
  useGetUserPujaCadaQuery,
  useGetIdBasedCadaQuery,
  useGetCadaPaymentsQuery,
  useAddPujaCadaMutation,
  useAddCadaPaymentMutation,
  usePujaCadaUpdateMutation,
  useDeletePujaCadaMutation,
} = pujaCada;
