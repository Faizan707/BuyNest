"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useRegisterUserMutation } from "@/api/userApi";
import type { CreateUserInput } from "@/types/api";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function RegisterForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateUserInput>({
    defaultValues: {
      isSeller: false,
    },
  });

  const [registerUser, { isLoading, error }] = useRegisterUserMutation();

  const onSubmit = async (data: CreateUserInput) => {
    try {
      await registerUser({
        ...data,
        isSeller: Boolean(data.isSeller),
      }).unwrap();

      router.push("/login");
    } catch {
      // error RTK Query se aata hai
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Name"
        placeholder="Your name"
        error={errors.name?.message}
        {...register("name", { required: "Name is required" })}
      />

      <Input
        label="Email"
        type="email"
        placeholder="you@email.com"
        error={errors.email?.message}
        {...register("email", { required: "Email is required" })}
      />

      <Input
        label="Password"
        type="password"
        placeholder="At least 6 characters"
        error={errors.password?.message}
        {...register("password", {
          required: "Password is required",
          minLength: { value: 6, message: "Min 6 characters" },
        })}
      />

      <label className="flex cursor-pointer items-start gap-3 rounded-md border border-line bg-paper px-3.5 py-3 text-sm text-ink">
        <input
          type="checkbox"
          {...register("isSeller")}
          className="mt-0.5 size-4 cursor-pointer accent-leaf"
        />
        <span>
          <span className="block font-medium">Create a seller account</span>
          <span className="text-muted">
            Open your own store and list products on BuyNest.
          </span>
        </span>
      </label>

      <Button type="submit" disabled={isLoading} className="mt-2 w-full">
        {isLoading ? "Creating account..." : "Create account"}
      </Button>

      {error && (
        <p className="text-sm text-danger">Failed to create account</p>
      )}
    </form>
  );
}
