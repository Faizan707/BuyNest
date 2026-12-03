import { Router } from "express";
import {
  createStoreController,
  getMyStoreController,
} from "../controllers/store";
import { authMiddleware, sellerMiddleware } from "../middleware/auth";

const storeRouter = Router();

storeRouter.post("/", authMiddleware, sellerMiddleware, createStoreController);
storeRouter.get("/me", authMiddleware, sellerMiddleware, getMyStoreController);

export default storeRouter;
