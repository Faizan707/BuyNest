import {
  ApiResponse,
  AuthResponse,
  CreateUserInput,
  LoginUserInput,
  UserResponse,
} from "@/types/api";
import { baseApi } from "./baseApi";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    registerUser: builder.mutation<ApiResponse<UserResponse>, CreateUserInput>({
      query: (body) => ({
        url: "/users/register",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),
    loginUser: builder.mutation<ApiResponse<AuthResponse>, LoginUserInput>({
      query: (body) => ({
        url: "/users/login",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useRegisterUserMutation, useLoginUserMutation } = userApi;
