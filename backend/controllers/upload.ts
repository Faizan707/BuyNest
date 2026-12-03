import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { uploadImage } from "../services/upload";

export async function uploadImageController(req: AuthRequest, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({
        data: null,
        message: "Image file is required",
        statusCode: 400,
      });
    }

    const result = await uploadImage(req.file.buffer);
    return res.status(result.statusCode).json(result);
  } catch (error) {
    console.error("Error while uploading image:", error);
    return res.status(500).json({
      data: null,
      message: "Failed to upload image",
      statusCode: 500,
    });
  }
}
