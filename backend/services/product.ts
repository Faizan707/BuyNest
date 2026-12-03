import ProductModel from "../models/product";
import StoreModel from "../models/store";
import { ApiResponse } from "../types/api-response.types";
import {
  CreateProductInput,
  ProductResponse,
} from "../types/product.types";

function toProductResponse(product: {
  _id: unknown;
  image: string;
  title: string;
  description: string;
  price: number;
  store: unknown;
}): ProductResponse {
  return {
    _id: String(product._id),
    image: product.image,
    title: product.title,
    description: product.description,
    price: product.price,
    store: String(product.store),
  };
}

export async function createProduct(
  ownerId: string,
  input: CreateProductInput
): Promise<ApiResponse<ProductResponse | null>> {
  const store = await StoreModel.findById(input.store);

  if (!store) {
    return {
      data: null,
      message: "Store not found",
      statusCode: 404,
    };
  }

  if (String(store.owner) !== ownerId) {
    return {
      data: null,
      message: "You can only add products to your own store",
      statusCode: 403,
    };
  }

  const product = await ProductModel.create({
    image: input.image,
    title: input.title,
    description: input.description,
    price: input.price,
    store: input.store,
  });

  return {
    data: toProductResponse(product),
    message: "Product created successfully",
    statusCode: 201,
  };
}

export async function getProducts(): Promise<
  ApiResponse<ProductResponse[]>
> {
  const products = await ProductModel.find().sort({ createdAt: -1 });

  return {
    data: products.map(toProductResponse),
    message: "Products fetched successfully",
    statusCode: 200,
  };
}

export async function getProductsByStore(
  storeId: string
): Promise<ApiResponse<ProductResponse[]>> {
  const products = await ProductModel.find({ store: storeId }).sort({
    createdAt: -1,
  });

  return {
    data: products.map(toProductResponse),
    message: "Store products fetched successfully",
    statusCode: 200,
  };
}

export async function getMyProducts(
  ownerId: string
): Promise<ApiResponse<ProductResponse[]>> {
  const store = await StoreModel.findOne({ owner: ownerId });

  if (!store) {
    return {
      data: [],
      message: "Create a store first to manage products",
      statusCode: 200,
    };
  }

  const products = await ProductModel.find({ store: store._id }).sort({
    createdAt: -1,
  });

  return {
    data: products.map(toProductResponse),
    message: "Your products fetched successfully",
    statusCode: 200,
  };
}
