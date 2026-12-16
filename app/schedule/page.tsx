"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { AdvantagesSection, ProgramSection, FaqSection, FinalCtaSection } from "@/components/ContentSections";

export default function SchedulePage() {
  const { t } = useLang();
  const [selectedPeriod, setSelectedPeriod] = useState(0);

  return (
    <main className="page-enter min-h-screen bg-white pb-20 text-ink">
      <section className="schedule-photo fullscreen-hero flex min-h-[calc(100svh-4rem)] items-center bg-ink text-white">
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start px-6 py-14 sm:px-10 md:px-12 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">LinguaHub <span className="mx-2 text-white/40">/</span> {t.nav.schedule}</p>
          <h1 className="display-type mt-5 max-w-3xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{t.schedule.title}</h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">{t.schedule.sub}</p>
          <p className="mt-8 border-l-2 border-primary pl-5 text-sm font-medium text-white/85">{t.schedule.note}</p>
          <Link href="/enroll" className="mt-9 inline-flex items-center gap-4 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white shadow-[0_14px_35px_rgba(184,145,31,0.25)] transition hover:-translate-y-0.5 hover:bg-secondary">
            {t.hero.cta1}<span aria-hidden="true">→</span>
          </Link>
        </div>
        <span className="absolute bottom-8 right-8 z-10 hidden rounded-full border border-primary/60 bg-black/25 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur md:inline-flex">{t.schedule.periods[0].title} · {t.schedule.periods[2].title}</span>
      </section>

      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:px-8 md:-mt-16 lg:px-12">
        <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_24px_70px_rgba(23,35,31,0.1)] sm:p-10">
          <div className="flex flex-col justify-between gap-3 border-b border-ink/10 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{t.nav.schedule}</p>
              <h2 className="display-type mt-3 text-3xl text-ink sm:text-4xl">{t.schedule.sub}</h2>
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">01 <span className="mx-1 text-primary">/</span> 03</span>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3" role="group" aria-label={t.nav.schedule}>
            {t.schedule.periods.map((period, index) => (
              <button
                key={period.title}
                type="button"
                aria-pressed={selectedPeriod === index}
                onClick={() => setSelectedPeriod(index)}
                className={`schedule-choice min-h-[190px] rounded-2xl border p-6 text-left transition ${selectedPeriod === index ? "border-primary bg-primary-light text-ink" : "border-ink/10 bg-white text-ink hover:border-primary/40 hover:bg-surface-alt"}`}
              >
                <span className={`display-type text-4xl italic ${selectedPeriod === index ? "text-primary-dark" : "text-primary"}`}>0{index + 1}</span>
                <span className="mt-7 block text-xl font-bold">{period.title}</span>
                <span className={`mt-3 block text-sm leading-7 ${selectedPeriod === index ? "text-ink/75" : "text-ink/65"}`}>{period.text}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-5 border-t border-ink/10 pt-7 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-dark">{t.schedule.periods[selectedPeriod].title}</p>
              <p className="mt-2 text-sm text-ink/65">{t.schedule.note}</p>
            </div>
            <Link href="/pricing" className="inline-flex shrink-0 items-center gap-3 rounded-full border border-primary/40 px-5 py-3 text-sm font-bold text-primary-dark transition hover:bg-primary-light">
              {t.pricing.price} · {t.pricing.unit}<span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-t border-ink/10 pt-10 md:grid-cols-[0.7fr_1.3fr] md:items-start">
          <h2 className="display-type text-3xl text-ink sm:text-4xl">{t.steps.title}</h2>
          <div className="grid gap-x-8 sm:grid-cols-3">
            {t.steps.items.map((step, index) => (
              <article key={step.t} className="border-t border-ink/10 py-6">
                <p className="text-xs font-bold text-secondary">0{index + 1}</p>
                <h3 className="mt-4 font-bold text-ink">{step.t}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/65">{step.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <AdvantagesSection />
      <ProgramSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
