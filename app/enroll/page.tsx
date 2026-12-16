"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { ProgramSection, TeachersSection, FaqSection } from "@/components/ContentSections";

export default function EnrollPage() {
  const { t } = useLang();

  return (
    <main className="page-enter bg-white">
      <section className="enroll-photo fullscreen-hero relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-ink text-white">
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-14 sm:px-10 md:px-12 lg:px-12">
          <div className="max-w-3xl">
            <p className="inline-flex rounded-full border border-primary/60 bg-black/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">{t.nav.enroll}</p>
            <h1 className="display-type mt-6 text-4xl leading-[1.03] sm:text-6xl lg:text-7xl">{t.cta.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">{t.cta.sub}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-4 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white shadow-[0_14px_35px_rgba(184,145,31,0.25)] transition hover:-translate-y-0.5 hover:bg-secondary">
                {t.cta.btn}<span aria-hidden="true">→</span>
              </Link>
              <Link href="/pricing" className="inline-flex items-center gap-4 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white transition hover:border-primary hover:text-primary">
                {t.pricing.price}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">LinguaHub</p>
              <h2 className="display-type mt-3 text-3xl text-ink sm:text-4xl">{t.steps.title}</h2>
            </div>
            <Link href="/courses" className="inline-flex items-center gap-3 text-sm font-bold text-secondary transition hover:text-primary-dark">{t.nav.courses} →</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {t.steps.items.map((step, index) => (
              <article key={step.t} className="group rounded-2xl border border-ink/10 bg-white p-7 shadow-[0_8px_25px_rgba(23,35,31,0.04)] transition hover:border-primary/40">
                <span className="display-type text-5xl italic text-primary">0{index + 1}</span>
                <h3 className="mt-6 text-xl font-bold text-ink">{step.t}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/65">{step.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ProgramSection />
      <TeachersSection />
      <FaqSection />
    </main>
  );
}
