import { createApi } from "@reduxjs/toolkit/query/react";
import { apiBaseQuery } from "@/redux/baseQuery";

export const villagePeople =
  createApi({
    reducerPath:
      "villagePeople",

    baseQuery: apiBaseQuery("/api/v1/village-people"),

    tagTypes: [
      "villagePeople",
    ],

    endpoints: (
      builder
    ) => ({

      // ======================================================
      // GET ALL PEOPLE
      // ======================================================

      getVillagePeople:
        builder.query({
          query: () => "/",

          providesTags: [
            "villagePeople",
          ],
        }),

      // ======================================================
      // GET SINGLE PERSON
      // ======================================================

      getSingleVillagePerson:
        builder.query({
          query: (id) =>
            `/${id}`,

          providesTags: [
            "villagePeople",
          ],
        }),

      // ======================================================
      // GET FAMILY TREE
      // ======================================================

      getFamilyTree:
        builder.query({
          query: (id) =>
            `/family/tree/${id}`,

          providesTags: [
            "villagePeople",
          ],
        }),

      // ======================================================
      // CREATE PERSON
      // ======================================================

      createVillagePerson:
        builder.mutation({
          query: (
            payload
          ) => ({
            url: "/",

            method: "POST",

            body: payload,
          }),

          invalidatesTags: [
            "villagePeople",
          ],
        }),

      // ======================================================
      // UPDATE PERSON
      // ======================================================

      updateVillagePerson:
        builder.mutation({
          query: ({
            id,
            data,
          }) => ({
            url: `/${id}`,

            method: "PUT",

            body: data,
          }),

          invalidatesTags: [
            "villagePeople",
          ],
        }),

      // ======================================================
      // DELETE PERSON
      // ======================================================

      deleteVillagePerson:
        builder.mutation({
          query: (id) => ({
            url: `/${id}`,

            method: "DELETE",
          }),

          invalidatesTags: [
            "villagePeople",
          ],
        }),

      // ======================================================
      // ADD SPOUSE
      // ======================================================

      addSpouse:
        builder.mutation({
          query: ({
            id,
            spouseId,
          }) => ({
            url: `/add-spouse/${id}`,

            method: "PUT",

            body: {
              spouseId,
            },
          }),

          invalidatesTags: [
            "villagePeople",
          ],
        }),

      // ======================================================
      // ADD CHILD
      // ======================================================

      addChild:
        builder.mutation({
          query: ({
            id,
            childId,
          }) => ({
            url: `/add-child/${id}`,

            method: "PUT",

            body: {
              childId,
            },
          }),

          invalidatesTags: [
            "villagePeople",
          ],
        }),
    }),
  });

export const {
  useGetVillagePeopleQuery,

  useGetSingleVillagePersonQuery,

  useGetFamilyTreeQuery,

  useCreateVillagePersonMutation,

  useUpdateVillagePersonMutation,

  useDeleteVillagePersonMutation,

  useAddSpouseMutation,

  useAddChildMutation,
} = villagePeople;