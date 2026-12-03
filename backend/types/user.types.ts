// DB / request ke liye full shape (password included)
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

// Pydantic response_model jaisa — password intentionally excluded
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
