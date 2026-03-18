import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { platformMeta, quickLinks, roadmap, teamSignals, useCases } from "@/data/platform";

export default function Home() {
  return (
    <AppShell
      eyebrow="Internal Engineering Operations Portal"
      title="Professional control center for releases, ownership, support, and internal requests"
      description="Your developers, DevOps team, and technical leads need one internal place to manage service ownership, release readiness, operational runbooks, and engineering support requests. This overview page gives that platform a clear home base."
    >
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-6">
          <section className="rounded-[28px] border border-slate-200/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
            <div className="flex flex-col gap-5">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Platform entry points</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">Navigate the core workflows</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-full px-5 py-3 text-sm font-medium transition hover:-translate-y-0.5 ${
                      link.primary
                        ? "bg-orange-300 text-slate-950 hover:bg-orange-200"
                        : "border border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {useCases.map((item) => (
                <div key={item.title} className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                  <p className="text-lg font-semibold text-slate-950">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[28px] border border-slate-200/70 bg-[#ea580c] p-6 shadow-[0_20px_60px_rgba(194,65,12,0.25)]">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-orange-950/70">Platform Roadmap</p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-orange-950">
                  How {platformMeta.shortName} becomes a full internal product
                </h2>
              </div>
              <Link href="/roadmap" className="rounded-full border border-orange-950/15 bg-orange-50/80 px-4 py-2 text-sm font-medium text-orange-950 hover:bg-orange-50">
                Open roadmap page
              </Link>
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {roadmap.map((item) => (
                <div key={item.phase} className="rounded-[24px] border border-orange-950/10 bg-orange-50/75 p-5">
                  <p className="text-sm uppercase tracking-[0.2em] text-orange-900/60">{item.phase}</p>
                  <p className="mt-2 text-lg font-semibold text-orange-950">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-orange-950/80">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="rounded-[28px] border border-slate-200/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Operational Snapshot</p>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-600">
              {platformMeta.shortName}
            </span>
          </div>
          <div className="mt-5 grid gap-3">
            {teamSignals.map((signal) => (
              <div key={signal.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">{signal.label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">{signal.value}</p>
                <p className="mt-2 text-sm text-slate-600">{signal.detail}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </AppShell>
  );
}
