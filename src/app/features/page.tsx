import Link from "next/link";
import { PublicHeader } from "@/components/site/ui";

const sections = [
  ["Owner operations", "Properties, rooms, beds, tenant verification, move-in/out, and occupancy rules."],
  ["Finance", "Billing rules, invoice preview, rent collection, expenses, receipts, and profit reports."],
  ["Tenant self-service", "Rent breakdown, UPI payment, payment history, room details, profile, and complaints."],
  ["Automation", "OTP, WhatsApp/SMS reminders, complaint updates, receipts, and billing cycle jobs."],
];

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-[#fbfaf7]">
      <PublicHeader />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#0f766e]">Features</p>
        <h1 className="mt-3 max-w-4xl text-5xl font-semibold tracking-tight">Every module from the hostel management spec, organized as a real product.</h1>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {sections.map(([title, text]) => (
            <article key={title} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-3 leading-7 text-zinc-600">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex gap-3">
          <Link href="/owner" className="rounded-md bg-[#0f3d35] px-5 py-3 font-semibold text-white">Owner portal</Link>
          <Link href="/tenant" className="rounded-md border border-zinc-300 px-5 py-3 font-semibold">Tenant portal</Link>
        </div>
      </section>
    </main>
  );
}
