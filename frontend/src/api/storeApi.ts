import type { ApiResponse, CreateStoreInput, StoreResponse } from "@/types/api";
import { baseApi } from "./baseApi";

export const storeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyStore: builder.query<ApiResponse<StoreResponse | null>, void>({
      query: () => "/stores/me",
      providesTags: ["Store"],
    }),
    createStore: builder.mutation<
      ApiResponse<StoreResponse | null>,
      CreateStoreInput
    >({
      query: (body) => ({
        url: "/stores",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Store"],
    }),
  }),
});

export const { useGetMyStoreQuery, useCreateStoreMutation } = storeApi;
