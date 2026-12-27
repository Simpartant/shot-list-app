import { useState } from "react";
import type { Crew } from "@/lib/shots/shooting";

const KEY = "shot-crew";

function read(): Crew {
  try {
    return window.localStorage.getItem(KEY) === "duo" ? "duo" : "solo";
  } catch {
    return "solo";
  }
}

export function useCrew() {
  const [crew, setCrew] = useState<Crew>(() => (typeof window === "undefined" ? "solo" : read()));

  function change(next: Crew) {
    setCrew(next);
    try {
      window.localStorage.setItem(KEY, next);
    } catch {}
  }

  return [crew, change] as const;
}
