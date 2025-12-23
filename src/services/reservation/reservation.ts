import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { IReservationModel } from "../../models";
import { API_ENDPOINTS } from "../url";
import type { IReservationInputModel } from "../../models/reservationList";

export const reservationApi = createApi({
  reducerPath: "reservationApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
  }),
  endpoints: (builder) => ({
    fetchReservation: builder.query<
      IReservationModel[],
      void
    >({
      query: (body) => ({
        url: API_ENDPOINTS.Reservation,
        method: "GET",
        body,
      }),
    }),

      saveReservation: builder.mutation<
      IReservationModel[],
      IReservationInputModel
    >({
      query: (body) => ({
        url: API_ENDPOINTS.Reservation,
        method: "POST",
        body,
      }),
    }),

    removeReservation: builder.query<
        IReservationModel[],
        void
        >({
          query: () => ({
            url: API_ENDPOINTS.Reservation,
            method: "DELETE",
          }),
          // invalidatesTags: ["Reservations"],
        }),
  }),
});

export const { useLazyFetchReservationQuery, useSaveReservationMutation } = reservationApi;
