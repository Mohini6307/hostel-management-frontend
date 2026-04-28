import Link from "next/link";
import { PublicHeader } from "@/components/site/ui";

const ownerFeatures = ["Multi-property workspace", "Room and bed occupancy", "Tenant onboarding", "Monthly billing", "Payment reconciliation", "P&L reports"];
const tenantFeatures = ["Rent dashboard", "UPI payment", "Room details", "Complaint tickets", "Receipts", "Notifications"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fbfaf7] text-zinc-950">
      <PublicHeader />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:py-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#0f766e]">Hostel and PG management SaaS</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">
            Run hostel operations with the clarity of a modern booking platform.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
            A complete frontend for hostel owners and tenants: properties, rooms, onboarding,
            billing, payments, expenses, complaints, reports, reminders, and resident self-service.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/owner" className="rounded-md bg-[#0f3d35] px-5 py-3 font-semibold text-white">
              Explore owner portal
            </Link>
            <Link href="/tenant" className="rounded-md border border-zinc-300 px-5 py-3 font-semibold text-zinc-950">
              Explore tenant portal
            </Link>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-zinc-200">
          <div className="rounded-xl bg-[#153f39] p-5 text-white">
            <p className="text-sm text-white/65">Green Leaf PG</p>
            <p className="mt-2 text-4xl font-semibold">91% occupied</p>
            <div className="mt-6 grid grid-cols-3 gap-2">
              {Array.from({ length: 18 }).map((_, index) => (
                <span key={index} className={`h-12 rounded ${index % 5 === 0 ? "bg-white/20" : "bg-white"}`} />
              ))}
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {["INR 8.6L billed", "18 complaints", "284 tenants"].map((item) => (
              <div key={item} className="rounded-lg bg-zinc-50 p-4 text-sm font-semibold">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 pb-14 sm:px-6 lg:grid-cols-2">
        <article className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
          <h2 className="text-2xl font-semibold">For hostel owners</h2>
          <p className="mt-3 text-zinc-600">Manage your PG portfolio, finances, tenants, operations, and communication from one workspace.</p>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {ownerFeatures.map((feature) => <span key={feature} className="rounded-md bg-zinc-50 p-3 text-sm font-medium">{feature}</span>)}
          </div>
        </article>
        <article className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
          <h2 className="text-2xl font-semibold">For tenants</h2>
          <p className="mt-3 text-zinc-600">Residents can see rent, room details, payment history, complaint status, receipts, and reminders.</p>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {tenantFeatures.map((feature) => <span key={feature} className="rounded-md bg-zinc-50 p-3 text-sm font-medium">{feature}</span>)}
          </div>
        </article>
      </section>
    </main>
  );
}
