import {
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";

export const villagePeople =
  createApi({
    reducerPath:
      "villagePeople",

    baseQuery: fetchBaseQuery({
      baseUrl:
        "https://rbc-server.vercel.app/api/v1/village-people",
    }),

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

            headers: {
              authorization: `Bearer ${localStorage.getItem(
                "access_token"
              )}`,
            },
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

            headers: {
              authorization: `Bearer ${localStorage.getItem(
                "access_token"
              )}`,
            },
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

            headers: {
              authorization: `Bearer ${localStorage.getItem(
                "access_token"
              )}`,
            },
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

            headers: {
              authorization: `Bearer ${localStorage.getItem(
                "access_token"
              )}`,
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

            headers: {
              authorization: `Bearer ${localStorage.getItem(
                "access_token"
              )}`,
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