import { Request, Response } from "express";
import { createUser, loginUser } from "../services/user";
import { CreateUserInput, LoginUserInput } from "../types/user.types";

export async function createUserController(req: Request, res: Response) {
  try {
    const body = req.body as CreateUserInput;

    if (!body.name || !body.email || !body.password) {
      return res.status(400).json({
        data: null,
        message: "name, email and password are required",
        statusCode: 400,
      });
    }

    const result = await createUser(body);
    return res.status(result.statusCode).json(result);
  } catch (error) {
    console.error("Error while creating user:", error);
    return res.status(500).json({
      data: null,
      message: "Failed to create user",
      statusCode: 500,
    });
  }
}

export async function loginUserController(req: Request, res: Response) {
  try {
    const body = req.body as LoginUserInput;

    if (!body.email || !body.password) {
      return res.status(400).json({
        data: null,
        message: "email and password are required",
        statusCode: 400,
      });
    }

    const result = await loginUser(body);
    return res.status(result.statusCode).json(result);
  } catch (error) {
    console.error("Error while logging in:", error);
    return res.status(500).json({
      data: null,
      message: "Failed to login",
      statusCode: 500,
    });
  }
}
