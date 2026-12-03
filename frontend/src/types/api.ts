export type ApiResponse<T> = {
  data: T;
  message: string;
  statusCode: number;
};

export type CreateUserInput = {
  name: string;
  email: string;
  password: string;
  isSeller?: boolean;
};

export type LoginUserInput = {
  email: string;
  password: string;
};

export type UserResponse = {
  _id: string;
  name: string;
  email: string;
  isSeller: boolean;
};

export type AuthResponse = {
  token: string;
  user: UserResponse;
};

export type CreateStoreInput = {
  name: string;
  description: string;
  logo?: string;
};

export type StoreResponse = {
  _id: string;
  name: string;
  description: string;
  logo?: string;
  owner: string;
};

export type CreateProductInput = {
  image: string;
  title: string;
  description: string;
  price: number;
  store: string;
};

export type ProductResponse = {
  _id: string;
  image: string;
  title: string;
  description: string;
  price: number;
  store: string;
};

export type UploadResponse = {
  url: string;
  publicId: string;
};
