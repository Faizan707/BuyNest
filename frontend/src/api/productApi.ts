import type {
  ApiResponse,
  CreateProductInput,
  ProductResponse,
} from "@/types/api";
import { baseApi } from "./baseApi";

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ApiResponse<ProductResponse[]>, void>({
      query: () => "/products",
      providesTags: ["Product"],
    }),
    getMyProducts: builder.query<ApiResponse<ProductResponse[]>, void>({
      query: () => "/products/mine",
      providesTags: ["Product"],
    }),
    createProduct: builder.mutation<
      ApiResponse<ProductResponse | null>,
      CreateProductInput
    >({
      query: (body) => ({
        url: "/products",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Product"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetMyProductsQuery,
  useCreateProductMutation,
} = productApi;
