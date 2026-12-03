"use client";

import { useState } from "react";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "@/store";

export default function Providers({ children }: { children: React.ReactNode }) {
  // Lazy init: store ek hi baar banta hai, children hamesha render hote hain
  // (null return Instant Navigation validation tod deta hai)
  const [store] = useState<AppStore>(() => makeStore());

  return <Provider store={store}>{children}</Provider>;
}
