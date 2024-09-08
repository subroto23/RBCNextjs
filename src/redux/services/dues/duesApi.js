import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const duesApi = createApi({
  reducerPath: "duesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app/due/details",
  }),
  endpoints: (builder) => ({
    getAllDues: builder.query({
      query: () => `/`,
      providesTags: ["Dues"],
    }),

    getIdBasedDues: builder.query({
      query: (id) => `${id}`,
      providesTags: ["Dues"],
    }),

    createDues: builder.mutation({
      query: (payload) => ({
        url: "/create",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      providesTags: ["Dues"],
    }),

    updateDueValue: builder.mutation({
      query: (payload) => ({
        url: `/update/${payload?.id}`,
        method: "PUT",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Dues"],
    }),

    deleteDues: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["Dues"],
    }),
  }),
});

export const {
  useGetAllDuesQuery,
  useGetIdBasedDuesQuery,
  useCreateDuesMutation,
  useUpdateDueValueMutation,
  useDeleteDuesMutation,
} = duesApi;
