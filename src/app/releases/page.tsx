import { AppShell } from "@/components/app-shell";
import { releaseChecklist } from "@/data/platform";

export default function ReleasesPage() {
  return (
    <AppShell
      eyebrow="Release Desk"
      title="Release readiness before production changes"
      description="This page helps teams reduce release confusion by making approvals, migration checks, rollback ownership, and deployment discipline visible before changes reach production."
    >
      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[28px] border border-slate-200/70 bg-[#111827] p-6 text-white shadow-[0_20px_60px_rgba(15,23,42,0.18)]">
          <p className="text-sm uppercase tracking-[0.28em] text-sky-200/70">Readiness Checklist</p>
          <div className="mt-5 grid gap-3">
            {releaseChecklist.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{item.title}</p>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">{item.status}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[28px] border border-slate-200/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Release Policy</p>
          <div className="mt-5 grid gap-4">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-lg font-semibold text-slate-950">Every release needs clear ownership</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">The engineer shipping the change and the person handling rollback should both be visible before approval.</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-lg font-semibold text-slate-950">Infrastructure-impacting changes need extra review</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">Database migrations, queue changes, auth flows, and secrets updates should be explicitly called out here.</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-lg font-semibold text-slate-950">This page is a future workflow engine</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">Later you can attach release forms, approvals, environment diffs, and deployment history from Dokploy or CI.</p>
            </div>
          </div>
        </section>
      </section>
    </AppShell>
  );
}
