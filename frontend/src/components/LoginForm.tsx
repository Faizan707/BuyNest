"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useLoginUserMutation } from "@/api/userApi";
import type { LoginUserInput } from "@/types/api";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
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
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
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
        placeholder="Your password"
        error={errors.password?.message}
        {...register("password", { required: "Password is required" })}
      />

      <Button type="submit" disabled={isLoading} className="mt-2 w-full">
        {isLoading ? "Signing in..." : "Sign in"}
      </Button>

      {error && (
        <p className="text-sm text-danger">Invalid email or password</p>
      )}
    </form>
  );
}
