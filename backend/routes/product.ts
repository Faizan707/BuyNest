import { Router } from "express";
import {
  createProductController,
  getMyProductsController,
  getProductsByStoreController,
  getProductsController,
} from "../controllers/product";
import { authMiddleware, sellerMiddleware } from "../middleware/auth";

const productRouter = Router();

productRouter.get("/", getProductsController);
productRouter.get(
  "/mine",
  authMiddleware,
  sellerMiddleware,
  getMyProductsController
);
productRouter.get("/store/:storeId", getProductsByStoreController);
productRouter.post(
  "/",
  authMiddleware,
  sellerMiddleware,
  createProductController
);

export default productRouter;
