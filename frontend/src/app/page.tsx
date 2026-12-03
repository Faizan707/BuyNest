"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

export default function Home() {
  const router = useRouter();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">BuyNest</h1>
      <div className="flex gap-3">
        <Button type="button" onClick={() => router.push("/login")}>
          Login
        </Button>
        <Button type="button" onClick={() => router.push("/register")}>
          Register
        </Button>
      </div>
    </main>
  );
}
