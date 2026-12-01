import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const rbcCadaApi = createApi({
  reducerPath: "rbcCadaApi ",
  tagTypes: ["Post", "rbcCadas"],
  baseQuery: apiBaseQuery(""),
  endpoints: (builder) => ({
    //AdminAllCadaGet
    getAllCadaForAdmin: builder.query({
      query: (id) => `/api/month/cada/admin`,
      providesTags: ["rbcCadas"],
    }),

    // getIdBasedPosts: builder.query({
    //   query: () => "/api/news/view",
    //   providesTags: ["Post"],
    // }),
    getuserRbcCada: builder.query({
      query: () => ({
        url: "api/month/cada/",
        method: "GET",
      }),
      providesTags: ["rbcCadas"],
    }),

    addNewMonthCada: builder.mutation({
      query: (payload) => ({
        url: "/api/month/cada/create",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["rbcCadas"],
    }),
    // deletePosts: builder.mutation({
    //   query: (id) => ({
    //     url: `/api/news/${id}`,
    //     method: "DELETE",
    //     headers: {
    //       authorization: `Bearer ${localStorage.getItem("access_token")}`,
    //     },
    //   }),
    //   invalidatesTags: ["Post"],
    // }),
    // postUpdate: builder.mutation({
    //   query: (payload) => ({
    //     url: `/api/news/update/${payload.id}`,
    //     method: "PUT",
    //     body: payload,
    //     headers: {
    //       authorization: `Bearer ${localStorage.getItem("access_token")}`,
    //     },
    //   }),
    //   invalidatesTags: ["Post"],
    // }),
  }),
});

export const {
  useGetuserRbcCadaQuery,
  useGetAllCadaForAdminQuery,
  useAddNewMonthCadaMutation,
} = rbcCadaApi;
