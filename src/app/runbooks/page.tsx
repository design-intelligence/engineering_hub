import { AppShell } from "@/components/app-shell";
import { runbooks } from "@/data/platform";

export default function RunbooksPage() {
  return (
    <AppShell
      eyebrow="Runbook Center"
      title="Operational guidance for incidents and failed deployments"
      description="This page gives the team a professional place to document first-response steps, escalation paths, and deployment troubleshooting procedures."
    >
      <section className="grid gap-4">
        {runbooks.map((item) => (
          <article key={item.system} className="rounded-[28px] border border-slate-200/70 bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white shadow-[0_20px_60px_rgba(15,23,42,0.18)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-semibold">{item.system}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">{item.summary}</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200">{item.window}</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">First check</p>
                <p className="mt-2 text-sm leading-7 text-slate-200">{item.firstCheck}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Escalation</p>
                <p className="mt-2 text-sm leading-7 text-slate-200">{item.escalation}</p>
              </div>
            </div>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
