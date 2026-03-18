import { AppShell } from "@/components/app-shell";
import { requestsQueue } from "@/data/platform";

export default function RequestsPage() {
  return (
    <AppShell
      eyebrow="Requests Queue"
      title="Internal support and platform request tracking"
      description="Use this page for staging requests, access approvals, logging access, CI changes, and shared engineering support. It is a strong foundation for an internal intake workflow."
    >
      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="grid gap-4">
          {requestsQueue.map((request) => (
            <article key={request.title} className="rounded-[28px] border border-slate-200/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-slate-950">{request.title}</h2>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white">{request.priority}</span>
              </div>
              <div className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                <div><p className="text-xs uppercase tracking-[0.2em] text-slate-400">Requesting team</p><p className="mt-1 font-medium">{request.team}</p></div>
                <div><p className="text-xs uppercase tracking-[0.2em] text-slate-400">SLA target</p><p className="mt-1 font-medium">{request.sla}</p></div>
              </div>
            </article>
          ))}
        </section>

        <aside className="rounded-[28px] border border-slate-200/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Intake categories</p>
          <div className="mt-5 grid gap-3">
            {[
              "Environment creation",
              "Access and permissions",
              "Monitoring and alerting",
              "CI/CD pipeline changes",
              "Infrastructure support",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-700">{item}</div>
            ))}
          </div>
        </aside>
      </section>
    </AppShell>
  );
}
