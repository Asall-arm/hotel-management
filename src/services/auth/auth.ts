import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { AdminModel } from "../../models/auth";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
  }),
  endpoints: (builder) => ({
    loginAdmin: builder.query<
      AdminModel[],
      { username: string; password: string }
    >({
      query: ({ username, password }) =>
        `/admins?username=${username}&password=${password}`,
    }),
  }),
});

export const { useLazyLoginAdminQuery } = authApi;
