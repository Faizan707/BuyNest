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
