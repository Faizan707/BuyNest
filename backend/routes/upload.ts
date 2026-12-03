import { Router } from "express";
import { uploadImageController } from "../controllers/upload";
import { authMiddleware, sellerMiddleware } from "../middleware/auth";
import { upload } from "../middleware/upload";

const uploadRouter = Router();

uploadRouter.post(
  "/",
  authMiddleware,
  sellerMiddleware,
  upload.single("image"),
  uploadImageController
);

export default uploadRouter;
