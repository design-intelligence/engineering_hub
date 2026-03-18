import { AppShell } from "@/components/app-shell";
import { services } from "@/data/platform";

type HealthTone = "stable" | "watch" | "planned";

const healthClasses: Record<HealthTone, string> = {
  stable: "border-emerald-200 bg-emerald-50 text-emerald-700",
  watch: "border-amber-200 bg-amber-50 text-amber-700",
  planned: "border-sky-200 bg-sky-50 text-sky-700",
};

export default function ServicesPage() {
  return (
    <AppShell
      eyebrow="Service Directory"
      title="Ownership, repository, and deployment visibility for engineering teams"
      description="Use this page to make service ownership obvious. It gives developers, DevOps, and leads a central place to see who owns each system, where it lives, and how it is deployed."
    >
      <section className="grid gap-4">
        {services.map((service) => (
          <article
            key={service.name}
            className="grid gap-4 rounded-[28px] border border-slate-200/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] lg:grid-cols-[1.2fr_0.8fr]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-semibold text-slate-950">{service.name}</h2>
                <span className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${healthClasses[service.health]}`}>
                  {service.health}
                </span>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{service.summary}</p>
            </div>
            <div className="grid gap-4 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-1">
              <div><p className="text-xs uppercase tracking-[0.2em] text-slate-400">Owner</p><p className="mt-1 font-medium">{service.owner}</p></div>
              <div><p className="text-xs uppercase tracking-[0.2em] text-slate-400">Stack</p><p className="mt-1 font-medium">{service.stack}</p></div>
              <div><p className="text-xs uppercase tracking-[0.2em] text-slate-400">Deployment</p><p className="mt-1 font-medium">{service.deployment}</p></div>
              <div><p className="text-xs uppercase tracking-[0.2em] text-slate-400">Repository</p><p className="mt-1 font-medium">{service.repository}</p></div>
              <div><p className="text-xs uppercase tracking-[0.2em] text-slate-400">Last deploy</p><p className="mt-1 font-medium">{service.lastDeploy}</p></div>
            </div>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
