import StoreModel from "../models/store";
import { ApiResponse } from "../types/api-response.types";
import { CreateStoreInput, StoreResponse } from "../types/store.types";

function toStoreResponse(store: {
  _id: unknown;
  name: string;
  description: string;
  logo?: string;
  owner: unknown;
}): StoreResponse {
  return {
    _id: String(store._id),
    name: store.name,
    description: store.description,
    logo: store.logo,
    owner: String(store.owner),
  };
}

export async function createStore(
  ownerId: string,
  input: CreateStoreInput
): Promise<ApiResponse<StoreResponse | null>> {
  const existingStore = await StoreModel.findOne({ owner: ownerId });
  if (existingStore) {
    return {
      data: null,
      message: "Store already exists for this seller",
      statusCode: 409,
    };
  }

  const store = await StoreModel.create({
    name: input.name,
    description: input.description,
    logo: input.logo,
    owner: ownerId,
  });

  return {
    data: toStoreResponse(store),
    message: "Store created successfully",
    statusCode: 201,
  };
}

export async function getMyStore(
  ownerId: string
): Promise<ApiResponse<StoreResponse | null>> {
  const store = await StoreModel.findOne({ owner: ownerId });

  if (!store) {
    return {
      data: null,
      message: "Store not created yet",
      statusCode: 200,
    };
  }

  return {
    data: toStoreResponse(store),
    message: "Store fetched successfully",
    statusCode: 200,
  };
}
