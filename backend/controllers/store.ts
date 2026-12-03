import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { createStore, getMyStore } from "../services/store";
import { CreateStoreInput } from "../types/store.types";

export async function createStoreController(req: AuthRequest, res: Response) {
  try {
    const body = req.body as CreateStoreInput;

    if (!body.name || !body.description) {
      return res.status(400).json({
        data: null,
        message: "name and description are required",
        statusCode: 400,
      });
    }

    const result = await createStore(req.user!.userId, body);
    return res.status(result.statusCode).json(result);
  } catch (error) {
    console.error("Error while creating store:", error);
    return res.status(500).json({
      data: null,
      message: "Failed to create store",
      statusCode: 500,
    });
  }
}

export async function getMyStoreController(req: AuthRequest, res: Response) {
  try {
    const result = await getMyStore(req.user!.userId);
    return res.status(result.statusCode).json(result);
  } catch (error) {
    console.error("Error while fetching store:", error);
    return res.status(500).json({
      data: null,
      message: "Failed to fetch store",
      statusCode: 500,
    });
  }
}
