"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { UserResponse } from "@/types/api";
import Button from "@/components/ui/Button";
import { clearAuth, getToken, getUser } from "@/lib/auth";

export default function SellerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<UserResponse | null>(null);

  useEffect(() => {
    const token = getToken();
    const currentUser = getUser();

    if (!token || !currentUser) {
      router.replace("/login");
      return;
    }

    if (!currentUser.isSeller) {
      router.replace("/");
      return;
    }

    setUser(currentUser);
  }, [router]);

  const handleLogout = () => {
    clearAuth();
    router.push("/login");
  };

  if (!user) {
    return (
      <main className="flex flex-1 items-center justify-center p-8">
        <p className="text-zinc-600">Loading...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">
          Seller Dashboard
        </h1>
        <Button type="button" onClick={handleLogout}>
          Logout
        </Button>
      </div>
      <p className="text-zinc-600">
        Welcome, {user.name}. Your seller account is active.
      </p>
    </main>
  );
}
