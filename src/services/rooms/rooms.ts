import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { IRoomModel } from "../../models";
import { API_ENDPOINTS } from "../url";
import type { ResponseModel } from "../../models/response";


export const roomsApi = createApi({
  reducerPath: "roomsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
  }),
  tagTypes: ["Rooms"],
  endpoints: (builder) => ({
    fetchRooms: builder.query<
       IRoomModel[] ,
     void
    >({
      query: (body) => ({
        url: API_ENDPOINTS.Room,
        method: "GET",
        body,
      }),
    }),

    removeRoom: builder.mutation<
      ResponseModel,
      number
      // ResponseModel,
      // {rooms: IRoomModel[]}
    >({
      query: (id) => ({
        url: `${API_ENDPOINTS.Room}/${id}`,
        method: "DELETE",
      }),
    }),

    addRoom: builder.mutation<IRoomModel, Omit<IRoomModel, "id">>({
      query: (body) => ({
      url: "/rooms",
      method: "POST",
      body,
    }),
    invalidatesTags: ["Rooms"],
}),

updateRoomStatus: builder.mutation<
  IRoomModel,
  { id: number; status: "reserved" | "available" }
>({
  query: ({ id, status }) => ({
    url: `/rooms/${id}`,
    method: "PATCH",
    body: { status },
  }),
  invalidatesTags: ["Rooms"],
}),

  }),
});

export const { useLazyFetchRoomsQuery, useAddRoomMutation, useUpdateRoomStatusMutation, useRemoveRoomMutation } = roomsApi;
