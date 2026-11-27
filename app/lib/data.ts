import seed from "@/data/seed.json";

// Single entry point for demo data. Swap for a real DB only if a scenario needs it.
export const db = seed;

export const eur = (n: number) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(n);
