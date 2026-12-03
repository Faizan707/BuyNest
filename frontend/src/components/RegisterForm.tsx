"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useRegisterUserMutation } from "@/api/userApi";
import type { CreateUserInput } from "@/types/api";
import Button from "@/components/ui/Button";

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
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto flex w-full max-w-sm flex-col gap-4"
    >
      <div>
        <input
          {...register("name", { required: "Name is required" })}
          placeholder="Name"
          className="w-full rounded border border-zinc-300 px-3 py-2"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      <div>
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
          placeholder="Email"
          className="w-full rounded border border-zinc-300 px-3 py-2"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div>
        <input
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Min 6 characters" },
          })}
          placeholder="Password"
          className="w-full rounded border border-zinc-300 px-3 py-2"
        />
        {errors.password && (
          <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-zinc-700">
        <input type="checkbox" {...register("isSeller")} className="size-4" />
        Create seller account
      </label>

      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Creating..." : "Register"}
      </Button>

      {error && (
        <p className="text-sm text-red-600">Failed to create user</p>
      )}
    </form>
  );
}
