import type { ApiResponse, UploadResponse } from "@/types/api";
import { baseApi } from "./baseApi";

export const uploadApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadImage: builder.mutation<ApiResponse<UploadResponse | null>, FormData>(
      {
        query: (body) => ({
          url: "/upload",
          method: "POST",
          body,
        }),
      }
    ),
  }),
});

export const { useUploadImageMutation } = uploadApi;
