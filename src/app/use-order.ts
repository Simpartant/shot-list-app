import { useState } from "react";
import type { ShootOrder } from "@/lib/shots/order";

const KEY = "shot-order";

function read(): ShootOrder {
  try {
    return window.localStorage.getItem(KEY) === "easy" ? "easy" : "video";
  } catch {
    return "video";
  }
}

export function useOrder() {
  const [order, setOrder] = useState<ShootOrder>(() => (typeof window === "undefined" ? "video" : read()));

  function change(next: ShootOrder) {
    setOrder(next);
    try {
      window.localStorage.setItem(KEY, next);
    } catch {}
  }

  return [order, change] as const;
}
