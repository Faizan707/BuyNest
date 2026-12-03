import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserModel from "../models/user";
import { ApiResponse } from "../types/api-response.types";
import {
  AuthResponse,
  CreateUserInput,
  LoginUserInput,
  UserResponse,
} from "../types/user.types";

function toUserResponse(user: {
  _id: unknown;
  name: string;
  email: string;
  isSeller: boolean;
}): UserResponse {
  return {
    _id: String(user._id),
    name: user.name,
    email: user.email,
    isSeller: user.isSeller,
  };
}

function createToken(user: { _id: unknown; isSeller: boolean }) {
  const secret = process.env.JWT_SECRET || "buynest_jwt_secret_change_me";

  return jwt.sign(
    {
      userId: String(user._id),
      isSeller: user.isSeller,
    },
    secret,
    { expiresIn: "7d" }
  );
}

export async function createUser(
  input: CreateUserInput
): Promise<ApiResponse<UserResponse | null>> {
  const existingUser = await UserModel.findOne({ email: input.email });
  if (existingUser) {
    return {
      data: null,
      message: "Email already registered",
      statusCode: 409,
    };
  }

  const hashedPassword = await bcrypt.hash(input.password, 10);

  const user = await UserModel.create({
    name: input.name,
    email: input.email,
    password: hashedPassword,
    isSeller: input.isSeller ?? false,
  });

  return {
    data: toUserResponse(user),
    message: "User created successfully",
    statusCode: 201,
  };
}

export async function loginUser(
  input: LoginUserInput
): Promise<ApiResponse<AuthResponse | null>> {
  const user = await UserModel.findOne({ email: input.email }).select(
    "+password"
  );

  if (!user) {
    return {
      data: null,
      message: "Invalid email or password",
      statusCode: 401,
    };
  }

  const isPasswordValid = await bcrypt.compare(input.password, user.password);
  if (!isPasswordValid) {
    return {
      data: null,
      message: "Invalid email or password",
      statusCode: 401,
    };
  }

  const token = createToken(user);

  return {
    data: {
      token,
      user: toUserResponse(user),
    },
    message: "Login successful",
    statusCode: 200,
  };
}
