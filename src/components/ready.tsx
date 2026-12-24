"use client";

import type { ReactNode } from "react";
import { useStore } from "@/lib/store";
import type { AppState } from "@/lib/store/state";
import { Loading } from "./ui";

export function Ready({ children }: { children: (s: AppState) => ReactNode }) {
  const { ready, state } = useStore();
  return ready ? <>{children(state)}</> : <Loading />;
}
