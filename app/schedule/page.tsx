"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";

export default function SchedulePage() {
  const { t } = useLang();
  const [selectedPeriod, setSelectedPeriod] = useState(0);

  return (
    <main className="page-enter min-h-screen pb-16">
      <section className="schedule-photo fullscreen-hero flex min-h-[calc(100svh-4rem)] items-center bg-secondary text-white">
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start px-6 py-14 sm:px-10 md:px-12 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">LinguaHub <span className="mx-2 text-white/40">/</span> {t.nav.schedule}</p>
          <h1 className="display-type mt-5 max-w-xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{t.schedule.title}</h1>
          <p className="mt-6 max-w-md text-base leading-7 text-white/75">{t.schedule.sub}</p>
          <p className="mt-8 border-l-2 border-primary pl-4 text-sm font-medium text-white/85">{t.schedule.note}</p>
          <Link href="/enroll" className="mt-9 inline-flex items-center gap-4 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-white">
            {t.hero.cta1}<span aria-hidden="true">↗</span>
          </Link>
        </div>
        <span className="absolute bottom-8 right-8 z-10 hidden rounded-full border border-white/40 bg-ink/25 px-4 py-2 text-xs font-semibold text-white backdrop-blur md:inline-flex">{t.schedule.periods[0].title} · {t.schedule.periods[2].title}</span>
      </section>

      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:px-8 md:-mt-16 lg:px-12">
        <div className="border border-ink/10 bg-white p-5 shadow-[0_24px_70px_rgba(25,44,39,0.12)] sm:p-8 md:p-10">
          <div className="flex flex-col justify-between gap-3 border-b border-ink/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">{t.nav.schedule}</p>
              <h2 className="display-type mt-2 text-3xl text-ink sm:text-4xl">{t.schedule.sub}</h2>
            </div>
            <span className="text-xs font-semibold text-ink/50">01 <span className="mx-1">/</span> 03</span>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3" role="group" aria-label={t.nav.schedule}>
            {t.schedule.periods.map((period, index) => (
              <button
                key={period.title}
                type="button"
                aria-pressed={selectedPeriod === index}
                onClick={() => setSelectedPeriod(index)}
                className={`schedule-choice min-h-[180px] border p-5 text-left transition sm:p-6 ${selectedPeriod === index ? "border-secondary bg-secondary text-white" : "border-ink/10 bg-[#f0f3eb] text-ink hover:border-secondary/50"}`}
              >
                <span className={`display-type text-4xl italic ${selectedPeriod === index ? "text-primary" : "text-secondary"}`}>0{index + 1}</span>
                <span className="mt-6 block text-xl font-bold">{period.title}</span>
                <span className={`mt-2 block text-sm leading-6 ${selectedPeriod === index ? "text-white/75" : "text-ink/65"}`}>{period.text}</span>
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-5 border-t border-ink/10 pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-secondary">{t.schedule.periods[selectedPeriod].title}</p>
              <p className="mt-1 text-sm text-ink/65">{t.schedule.note}</p>
            </div>
            <Link href="/pricing" className="inline-flex shrink-0 items-center gap-3 text-sm font-bold text-secondary hover:text-secondary-dark">
              {t.pricing.price} · {t.pricing.unit}<span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:items-start">
          <h2 className="display-type text-3xl text-ink sm:text-4xl">{t.steps.title}</h2>
          <div className="grid gap-x-7 sm:grid-cols-3">
            {t.steps.items.map((step, index) => (
              <article key={step.t} className="border-t border-ink/15 py-5">
                <p className="text-xs font-bold text-secondary">0{index + 1}</p>
                <h3 className="mt-3 font-bold text-ink">{step.t}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/65">{step.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}