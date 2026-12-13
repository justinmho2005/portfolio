"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("focus", onChange);
  return () => window.removeEventListener("focus", onChange);
}

const currentYear = () => new Date().getFullYear();

// Static pages can outlive the year in which they were built.
export default function CopyrightYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => buildYear);
}
