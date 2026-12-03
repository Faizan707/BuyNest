import { Request, Response } from "express";
import { AuthRequest } from "../middleware/auth";
import {
  createProduct,
  getMyProducts,
  getProducts,
  getProductsByStore,
} from "../services/product";
import { CreateProductInput } from "../types/product.types";

export async function createProductController(req: AuthRequest, res: Response) {
  try {
    const body = req.body as CreateProductInput;

    if (
      !body.image ||
      !body.title ||
      !body.description ||
      body.price === undefined ||
      !body.store
    ) {
      return res.status(400).json({
        data: null,
        message: "image, title, description, price and store are required",
        statusCode: 400,
      });
    }

    const result = await createProduct(req.user!.userId, body);
    return res.status(result.statusCode).json(result);
  } catch (error) {
    console.error("Error while creating product:", error);
    return res.status(500).json({
      data: null,
      message: "Failed to create product",
      statusCode: 500,
    });
  }
}

export async function getProductsController(_req: Request, res: Response) {
  try {
    const result = await getProducts();
    return res.status(result.statusCode).json(result);
  } catch (error) {
    console.error("Error while fetching products:", error);
    return res.status(500).json({
      data: null,
      message: "Failed to fetch products",
      statusCode: 500,
    });
  }
}

export async function getProductsByStoreController(
  req: Request,
  res: Response
) {
  try {
    const storeIdParam = req.params.storeId;
    const storeId = Array.isArray(storeIdParam) ? storeIdParam[0] : storeIdParam;

    if (!storeId) {
      return res.status(400).json({
        data: null,
        message: "storeId is required",
        statusCode: 400,
      });
    }

    const result = await getProductsByStore(storeId);
    return res.status(result.statusCode).json(result);
  } catch (error) {
    console.error("Error while fetching store products:", error);
    return res.status(500).json({
      data: null,
      message: "Failed to fetch store products",
      statusCode: 500,
    });
  }
}

export async function getMyProductsController(req: AuthRequest, res: Response) {
  try {
    const result = await getMyProducts(req.user!.userId);
    return res.status(result.statusCode).json(result);
  } catch (error) {
    console.error("Error while fetching my products:", error);
    return res.status(500).json({
      data: null,
      message: "Failed to fetch your products",
      statusCode: 500,
    });
  }
}
