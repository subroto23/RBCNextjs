import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const userAuth = createApi({
  reducerPath: "userAuth",
  tagTypes: ["user", "me"],
  baseQuery: apiBaseQuery(""),
  endpoints: (builder) => ({
    getAllUsers: builder.query({
      query: () => ({
        url: "/api/auth/user",
        method: "GET",
      }),
      providesTags: ["user"],
    }),
    // The signed-in user's own record. Cached for 10 minutes and normalised so
    // callers can always read `role` (missing or null role means "user").
    getSingleUser: builder.query({
      query: () => ({
        url: "/api/auth/single/user",
        method: "GET",
      }),
      keepUnusedDataFor: 600,
      transformResponse: (res) => {
        const u = res && typeof res === "object" ? res.payload || res.data || res : {};
        return { ...u, role: typeof u.role === "string" && u.role ? u.role : "user" };
      },
      providesTags: ["me"],
    }),

    deleteAuthUser: builder.mutation({
      query: (id) => ({
        url: `/api/auth/user/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["user"],
    }),
    updateRoleUser: builder.mutation({
      query: (payload) => ({
        url: `/api/auth/user/update/${payload.id}`,
        method: "PATCH",
        body: payload,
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
