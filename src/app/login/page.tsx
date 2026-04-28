import Link from "next/link";
import { PublicHeader } from "@/components/site/ui";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#fbfaf7]">
      <PublicHeader />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#0f766e]">OTP login</p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tight">Sign in as owner or tenant.</h1>
          <p className="mt-4 leading-7 text-zinc-600">Frontend-only login preview with role-based entry points for the two portals.</p>
        </div>
        <form className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
          <label className="grid gap-2 text-sm font-semibold">
            Mobile number
            <input className="rounded-md border border-zinc-300 px-3 py-3 font-normal" placeholder="+91 98765 43210" />
          </label>
          <button className="mt-4 w-full rounded-md bg-[#0f3d35] px-4 py-3 font-semibold text-white">Request OTP</button>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Link href="/owner" className="rounded-md border border-zinc-300 px-4 py-3 text-center font-semibold">Owner portal</Link>
            <Link href="/tenant" className="rounded-md border border-zinc-300 px-4 py-3 text-center font-semibold">Tenant portal</Link>
          </div>
        </form>
      </section>
    </main>
  );
}
