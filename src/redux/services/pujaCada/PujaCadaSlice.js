import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const pujaCada = createApi({
  reducerPath: "pujaCada",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app",
  }),
  endpoints: (builder) => ({
    getUserPujaCada: builder.query({
      query: () => ({
        url: "/cada/details",
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      providesTags: ["cada"],
    }),
    addPujaCada: builder.mutation({
      query: (payload) => ({
        url: "/cada/details/create",
        method: "POST",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["cada"],
    }),
    getIdBasedCada: builder.query({
      query: (id) => ({
        url: `/cada/details/${id}`,
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["cada"],
    }),
    // deletePosts: builder.mutation({
    //   query: (id) => ({
    //     url: `/cada/details/${id}`,
    //     method: "DELETE",
    //     headers: {
    //       authorization: `Bearer ${localStorage.getItem("access_token")}`,
    //     },
    //   }),
    //   invalidatesTags: ["cada"],
    // }),
    pujaCadaUpdate: builder.mutation({
      query: (payload) => ({
        url: `/cada/details/update/${payload.id}`,
        method: "PATCH",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["cada"],
    }),
  }),
});

export const {
  useGetUserPujaCadaQuery,
  useGetIdBasedCadaQuery,
  useAddPujaCadaMutation,
  usePujaCadaUpdateMutation,
} = pujaCada;
