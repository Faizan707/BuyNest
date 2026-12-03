"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useCreateStoreMutation } from "@/api/storeApi";
import { useUploadImageMutation } from "@/api/uploadApi";
import type { CreateStoreInput } from "@/types/api";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

type CreateStoreFormProps = {
  onSuccess: () => void;
};

export default function CreateStoreForm({ onSuccess }: CreateStoreFormProps) {
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateStoreInput>();

  const [createStore, { isLoading: isCreating }] = useCreateStoreMutation();
  const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();

  const onSubmit = async (data: CreateStoreInput) => {
    try {
      setFormError("");
      let logoUrl: string | undefined;

      if (logoFile) {
        const formData = new FormData();
        formData.append("image", logoFile);
        const uploadResult = await uploadImage(formData).unwrap();
        if (!uploadResult.data?.url) {
          setFormError(uploadResult.message || "Logo upload failed");
          return;
        }
        logoUrl = uploadResult.data.url;
      }

      const result = await createStore({
        name: data.name,
        description: data.description,
        logo: logoUrl,
      }).unwrap();

      if (result.statusCode >= 400) {
        setFormError(result.message);
        return;
      }

      onSuccess();
    } catch {
      setFormError("Failed to create store");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Store name"
        placeholder="My Nest Shop"
        error={errors.name?.message}
        {...register("name", { required: "Store name is required" })}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-ink">Description</label>
        <textarea
          rows={4}
          placeholder="What do you sell?"
          className="w-full rounded-md border border-line bg-paper px-3.5 py-2.5 text-ink outline-none transition placeholder:text-muted/70 focus:border-leaf focus:ring-2 focus:ring-leaf/20"
          {...register("description", {
            required: "Description is required",
          })}
        />
        {errors.description && (
          <p className="text-sm text-danger">{errors.description.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-ink">Store logo</label>
        <input
          type="file"
          accept="image/*"
          className="cursor-pointer text-sm text-muted file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-mist file:px-3 file:py-2 file:text-ink"
          onChange={(event) => {
            const file = event.target.files?.[0] || null;
            setLogoFile(file);
            setLogoPreview(file ? URL.createObjectURL(file) : "");
          }}
        />
        {logoPreview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logoPreview}
            alt="Logo preview"
            className="mt-2 h-20 w-20 rounded-md object-cover"
          />
        )}
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={isCreating || isUploading}
      >
        {isUploading || isCreating ? "Saving..." : "Create store"}
      </Button>

      {formError && <p className="text-sm text-danger">{formError}</p>}
    </form>
  );
}
