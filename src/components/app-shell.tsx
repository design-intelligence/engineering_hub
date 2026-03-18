"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { navigation, platformMeta } from "@/data/platform";

type AppShellProps = {
  children: ReactNode;
  eyebrow: string;
  title: string;
  description: string;
};

export function AppShell({ children, eyebrow, title, description }: AppShellProps) {
  const pathname = usePathname();
  const activeNav = navigation.find((item) => item.href === pathname) ?? navigation[0];
  const topNav = navigation.slice(0, 4);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.18),_transparent_24%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.16),_transparent_28%),linear-gradient(180deg,_#08111e_0%,_#0d1b2d_22%,_#f4efe6_22%,_#efe9de_100%)] text-slate-950">
      <div className="mx-auto grid min-h-screen w-full max-w-7xl gap-6 px-4 py-4 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
        <aside className="rounded-[30px] border border-white/10 bg-slate-950/90 p-4 text-white shadow-[0_30px_90px_rgba(2,6,23,0.45)] backdrop-blur lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:p-5">
          <div className="flex h-full flex-col">
            <Link href="/" className="rounded-[24px] border border-white/10 bg-white/5 p-4 block hover:bg-white/10">
              <p className="text-xs uppercase tracking-[0.32em] text-orange-200/80">{platformMeta.shortName}</p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-tight text-white">
                {platformMeta.tagline}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {platformMeta.summary}
              </p>
            </Link>

            <nav className="mt-4 grid gap-2">
              {navigation.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-[22px] border p-4 transition ${
                      active
                        ? "border-orange-300/50 bg-orange-300 text-slate-950 shadow-[0_10px_30px_rgba(251,146,60,0.2)]"
                        : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold">{item.label}</span>
                      <span className={`text-[10px] uppercase tracking-[0.2em] ${active ? "text-slate-900/70" : "text-slate-400"}`}>
                        {active ? "Open" : "Page"}
                      </span>
                    </div>
                    <p className={`mt-2 text-sm ${active ? "text-slate-900/80" : "text-slate-300"}`}>
                      {item.description}
                    </p>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 grid gap-3 rounded-[24px] border border-white/10 bg-white/5 p-4 text-sm text-slate-300 lg:mt-auto">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Active area</p>
                <p className="mt-1 font-medium text-white">{activeNav.label}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Deployment</p>
                <p className="mt-1 font-medium text-white">{platformMeta.deploymentLabel}</p>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex flex-col gap-6 pb-6">
          <header className="rounded-[30px] border border-white/10 bg-slate-950/85 p-6 text-white shadow-[0_30px_90px_rgba(2,6,23,0.32)] backdrop-blur md:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                  <Link href="/" className="rounded-full border border-white/10 bg-white/5 px-3 py-1 hover:bg-white/10">
                    {platformMeta.name}
                  </Link>
                  <span className="text-slate-500">/</span>
                  <span className="rounded-full border border-orange-300/20 bg-orange-300/10 px-3 py-1 text-orange-100">
                    {activeNav.label}
                  </span>
                </div>

                <nav className="hidden flex-wrap gap-2 lg:flex">
                  {topNav.map((item) => {
                    const active = pathname === item.href;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`rounded-full border px-4 py-2 text-sm ${
                          active
                            ? "border-orange-300 bg-orange-300 text-slate-950"
                            : "border-white/15 bg-white/5 text-white hover:bg-white/10"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
                <div className="max-w-4xl">
                  <p className="text-sm uppercase tracking-[0.35em] text-orange-200/80">{eyebrow}</p>
                  <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight sm:text-5xl">
                    {title}
                  </h1>
                  <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                    {description}
                  </p>
                </div>
                <div className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200">
                  {activeNav.description}
                </div>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-1 lg:hidden">
                {navigation.map((item) => {
                  const active = pathname === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm ${
                        active
                          ? "border-orange-300 bg-orange-300 text-slate-950"
                          : "border-white/15 bg-white/5 text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </header>

          {children}
        </div>
      </div>
    </main>
  );
}
