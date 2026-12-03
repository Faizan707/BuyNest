import { v2 as cloudinary } from "cloudinary";
import { ApiResponse } from "../types/api-response.types";

export type UploadResponse = {
  url: string;
  publicId: string;
};

export async function uploadImage(
  fileBuffer: Buffer
): Promise<ApiResponse<UploadResponse | null>> {
  const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET || "buynest";
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;

  if (!cloudName) {
    return {
      data: null,
      message: "Cloudinary cloud name is missing",
      statusCode: 500,
    };
  }

  // Unsigned preset uploads only need cloud_name + preset
  cloudinary.config({
    cloud_name: cloudName,
    secure: true,
  });

  const result = await new Promise<{ secure_url: string; public_id: string }>(
    (resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            upload_preset: uploadPreset,
            unsigned: true,
            resource_type: "image",
          },
          (error, uploaded) => {
            if (error || !uploaded) {
              reject(error || new Error("Upload failed"));
              return;
            }
            resolve({
              secure_url: uploaded.secure_url,
              public_id: uploaded.public_id,
            });
          }
        )
        .end(fileBuffer);
    }
  );

  return {
    data: {
      url: result.secure_url,
      publicId: result.public_id,
    },
    message: "Image uploaded successfully",
    statusCode: 201,
  };
}
