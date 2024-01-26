import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// https://rbc-server.vercel.app
export const userAuth = createApi({
  reducerPath: "userAuth",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rbc-server.vercel.app",
  }),
  endpoints: (builder) => ({
    getAllUsers: builder.query({
      query: () => ({
        url: "/api/auth/user",
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      providesTags: ["user"],
    }),
    getSingleUser: builder.query({
      query: () => ({
        url: "/api/auth/single/user",
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      providesTags: ["user"],
    }),

    deleteAuthUser: builder.mutation({
      query: (id) => ({
        url: `/api/auth/user/delete/${id}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["user"],
    }),
    updateRoleUser: builder.mutation({
      query: (payload) => ({
        url: `/api/auth/user/update/${payload.id}`,
        method: "PATCH",
        body: payload,
        headers: {
          authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      }),
      invalidatesTags: ["user"],
    }),
  }),
});

export const {
  useGetAllUsersQuery,
  useGetSingleUserQuery,
  useDeleteAuthUserMutation,
  useUpdateRoleUserMutation,
} = userAuth;
