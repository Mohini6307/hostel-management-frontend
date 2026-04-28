import Link from "next/link";
import type { PortalScreen } from "@/lib/site-data";

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#0f3d35] text-sm font-bold text-white">
        HH
      </span>
      <span>
        <span className="block text-base font-semibold text-zinc-950">HostelHub</span>
        <span className="block text-xs text-zinc-500">PG and hostel management</span>
      </span>
    </Link>
  );
}

export function PublicHeader() {
  const nav = [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Owner", href: "/owner" },
    { label: "Tenant", href: "/tenant" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-[#fbfaf7]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <Brand />
        <nav className="flex flex-wrap items-center gap-2 text-sm">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 font-medium text-zinc-700 hover:bg-zinc-100">
              {item.label}
            </Link>
          ))}
          <Link href="/login" className="rounded-md border border-zinc-300 px-4 py-2 font-semibold text-zinc-950">
            Log in
          </Link>
          <Link href="/owner" className="rounded-md bg-[#0f3d35] px-4 py-2 font-semibold text-white">
            Open workspace
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function PortalShell({
  nav,
  role,
  children,
}: {
  nav: { label: string; href: string }[];
  role: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#f4f1ea] text-zinc-950">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-zinc-200 bg-white p-4 lg:sticky lg:top-0 lg:h-screen">
          <Brand />
          <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-[#0f766e]">{role}</p>
          <nav className="mt-3 grid gap-1">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/" className="mt-6 block rounded-md border border-zinc-300 px-3 py-2 text-center text-sm font-semibold">
            Website
          </Link>
        </aside>
        <section className="min-w-0 p-4 sm:p-6 lg:p-8">{children}</section>
      </div>
    </main>
  );
}

export function Pill({ children }: { children: string }) {
  const tone =
    children.includes("Paid") || children.includes("Approved") || children.includes("Resolved") || children.includes("Enabled")
      ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
      : children.includes("Overdue") || children.includes("Open") || children.includes("Failed")
        ? "bg-rose-50 text-rose-700 ring-rose-100"
        : "bg-amber-50 text-amber-700 ring-amber-100";

  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${tone}`}>{children}</span>;
}

export function MetricGrid({ stats }: { stats: PortalScreen["stats"] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article key={stat.label} className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-zinc-500">{stat.label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950">{stat.value}</p>
          <p className="mt-2 text-sm text-zinc-600">{stat.note}</p>
        </article>
      ))}
    </div>
  );
}

export function PortalScreenView({ screen }: { screen: PortalScreen }) {
  return (
    <div className="grid gap-5">
      <div className="rounded-xl bg-[#153f39] p-5 text-white shadow-sm sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wide text-white/65">{screen.eyebrow}</p>
        <div className="mt-3 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{screen.title}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">{screen.description}</p>
          </div>
          <button className="rounded-md bg-white px-4 py-3 text-sm font-semibold text-zinc-950">{screen.cta}</button>
        </div>
      </div>

      <MetricGrid stats={screen.stats} />

      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:p-5">
          <h2 className="text-xl font-semibold">Current workspace</h2>
          <div className="mt-4 grid gap-3">
            {screen.primary.map((item) => (
              <article key={item.title} className="rounded-lg bg-zinc-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-600">{item.detail}</p>
                  </div>
                  <Pill>{item.meta}</Pill>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:p-5">
          <h2 className="text-xl font-semibold">Summary</h2>
          <div className="mt-4 grid gap-3">
            {screen.side.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-lg bg-zinc-50 p-3">
                <span className="text-sm text-zinc-600">{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-semibold">Records</h2>
          <div className="flex gap-2">
            <input className="min-w-0 rounded-md border border-zinc-300 px-3 py-2 text-sm" placeholder="Search" />
            <button className="rounded-md border border-zinc-300 px-3 py-2 text-sm font-semibold">Filter</button>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-zinc-500">
              <tr>
                <th className="py-2">Name</th>
                <th>Property</th>
                <th>Room</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {screen.rows.map((row) => (
                <tr key={`${row.name}-${row.status}`} className="border-t border-zinc-100">
                  <td className="py-3 font-medium">{row.name}</td>
                  <td>{row.property}</td>
                  <td>{row.room}</td>
                  <td>{row.category}</td>
                  <td>{row.amount}</td>
                  <td>{row.date}</td>
                  <td><Pill>{row.status}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
