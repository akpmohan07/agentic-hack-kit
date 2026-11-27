import { db, eur } from "@/lib/data";

// Placeholder home. $hack replaces this with the first slice.
export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-semibold">{db.shop.name}</h1>
      <p className="mt-1 text-sm opacity-70">{db.shop.category} · {db.shop.city}</p>
      <ul className="mt-6 divide-y">
        {db.orders.map((o) => (
          <li key={o.id} className="flex justify-between py-2">
            <span>Order #{o.id} · {o.status}</span>
            <span>{eur(o.total)}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
