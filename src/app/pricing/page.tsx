import Link from "next/link";
import { PublicHeader } from "@/components/site/ui";

const plans = [
  ["Starter", "INR 2,999", "Single PG, tenant portal, rent tracking, complaint desk"],
  ["Growth", "INR 6,999", "Multiple properties, billing automation, reports, WhatsApp reminders"],
  ["Portfolio", "Custom", "Advanced workflows, priority support, migration, custom integrations"],
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#fbfaf7]">
      <PublicHeader />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#0f766e]">Pricing</p>
        <h1 className="mt-3 max-w-3xl text-5xl font-semibold tracking-tight">Plans for PG owners growing from one property to a full portfolio.</h1>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map(([name, price, details]) => (
            <article key={name} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
              <h2 className="text-2xl font-semibold">{name}</h2>
              <p className="mt-4 text-4xl font-semibold">{price}</p>
              <p className="mt-4 min-h-20 leading-7 text-zinc-600">{details}</p>
              <Link href="/owner" className="mt-6 inline-block rounded-md bg-[#0f3d35] px-5 py-3 font-semibold text-white">Preview plan</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
