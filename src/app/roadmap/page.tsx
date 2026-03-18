import { AppShell } from "@/components/app-shell";
import { roadmap } from "@/data/platform";

export default function RoadmapPage() {
  return (
    <AppShell
      eyebrow="Platform Roadmap"
      title="Planned upgrades for turning the portal into a full internal system"
      description="This page helps the team align on what comes next: authentication, editable records, live integrations, and deeper operational workflows."
    >
      <section className="grid gap-4 lg:grid-cols-3">
        {roadmap.map((item) => (
          <article
            key={item.phase}
            className="rounded-[28px] border border-slate-200/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{item.phase}</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.detail}</p>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
