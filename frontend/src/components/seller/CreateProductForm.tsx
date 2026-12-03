"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useCreateProductMutation } from "@/api/productApi";
import { useUploadImageMutation } from "@/api/uploadApi";
import type { CreateProductInput } from "@/types/api";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

type ProductFormValues = Omit<CreateProductInput, "image" | "store">;

type CreateProductFormProps = {
  storeId: string;
  onSuccess: () => void;
};

export default function CreateProductForm({
  storeId,
  onSuccess,
}: CreateProductFormProps) {
  const [imagePreview, setImagePreview] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormValues>();

  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();

  const onSubmit = async (data: ProductFormValues) => {
    try {
      setFormError("");

      if (!imageFile) {
        setFormError("Product image is required");
        return;
      }

      const formData = new FormData();
      formData.append("image", imageFile);
      const uploadResult = await uploadImage(formData).unwrap();

      if (!uploadResult.data?.url) {
        setFormError(uploadResult.message || "Image upload failed");
        return;
      }

      const result = await createProduct({
        title: data.title,
        description: data.description,
        price: Number(data.price),
        image: uploadResult.data.url,
        store: storeId,
      }).unwrap();

      if (result.statusCode >= 400) {
        setFormError(result.message);
        return;
      }

      onSuccess();
    } catch {
      setFormError("Failed to create product");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Title"
        placeholder="Product title"
        error={errors.title?.message}
        {...register("title", { required: "Title is required" })}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-ink">Description</label>
        <textarea
          rows={4}
          placeholder="Describe your product"
          className="w-full rounded-md border border-line bg-paper px-3.5 py-2.5 text-ink outline-none transition placeholder:text-muted/70 focus:border-leaf focus:ring-2 focus:ring-leaf/20"
          {...register("description", {
            required: "Description is required",
          })}
        />
        {errors.description && (
          <p className="text-sm text-danger">{errors.description.message}</p>
        )}
      </div>

      <Input
        label="Price"
        type="number"
        step="0.01"
        min="0"
        placeholder="0.00"
        error={errors.price?.message}
        {...register("price", {
          required: "Price is required",
          min: { value: 0, message: "Price must be 0 or more" },
        })}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-ink">Product image</label>
        <input
          type="file"
          accept="image/*"
          className="cursor-pointer text-sm text-muted file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-mist file:px-3 file:py-2 file:text-ink"
          onChange={(event) => {
            const file = event.target.files?.[0] || null;
            setImageFile(file);
            setImagePreview(file ? URL.createObjectURL(file) : "");
          }}
        />
        {imagePreview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imagePreview}
            alt="Product preview"
            className="mt-2 h-28 w-full rounded-md object-cover"
          />
        )}
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={isCreating || isUploading}
      >
        {isUploading || isCreating ? "Saving..." : "Add product"}
      </Button>

      {formError && <p className="text-sm text-danger">{formError}</p>}
    </form>
  );
}
