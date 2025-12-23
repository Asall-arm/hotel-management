import { authApi } from "../services/auth/auth";
import { reservationApi } from "../services/reservation/reservation";
import { roomsApi } from "../services/rooms/rooms";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    [roomsApi.reducerPath]: roomsApi.reducer,
    [reservationApi.reducerPath]: reservationApi.reducer,
    [authApi.reducerPath]: authApi.reducer,

  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(
      roomsApi.middleware,
      reservationApi.middleware,
      authApi.middleware,

    ),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

export * from "./folder-management";
