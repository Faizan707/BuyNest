"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useLoginUserMutation } from "@/api/userApi";
import type { LoginUserInput } from "@/types/api";
import Button from "@/components/ui/Button";
import { saveAuth } from "@/lib/auth";

export default function LoginForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginUserInput>();

  const [loginUser, { isLoading, error }] = useLoginUserMutation();

  const onSubmit = async (data: LoginUserInput) => {
    try {
      const result = await loginUser(data).unwrap();

      if (!result.data) return;

      saveAuth(result.data.token, result.data.user);

      if (result.data.user.isSeller) {
        router.push("/seller/dashboard");
      } else {
        router.push("/");
      }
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
          {...register("password", { required: "Password is required" })}
          placeholder="Password"
          className="w-full rounded border border-zinc-300 px-3 py-2"
        />
        {errors.password && (
          <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Logging in..." : "Login"}
      </Button>

      {error && (
        <p className="text-sm text-red-600">Invalid email or password</p>
      )}
    </form>
  );
}
