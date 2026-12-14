"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function EnrollPage() {
  const { t } = useLang();

  return (
    <main className="page-enter">
      <section className="enroll-photo fullscreen-hero relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="absolute inset-0 z-10 bg-ink/65" />
        <div className="relative z-20 mx-auto w-full max-w-7xl px-6 py-14 sm:px-10 md:px-12 lg:px-12">
          <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{t.nav.enroll}</p>
          <h1 className="display-type mt-4 text-4xl leading-tight sm:text-5xl md:text-6xl">{t.cta.title}</h1>
          <p className="mt-4 max-w-xl leading-7 text-white/80">{t.cta.sub}</p>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-4 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-white">
            {t.cta.btn}<span aria-hidden="true">↗</span>
          </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-6 sm:flex-row sm:items-end">
          <h2 className="display-type text-3xl text-ink">{t.steps.title}</h2>
          <Link href="/courses" className="text-sm font-bold text-secondary hover:text-secondary-dark">{t.nav.courses} ↗</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {t.steps.items.map((step, index) => (
            <article key={step.t} className="border-b border-ink/15 py-6 md:border-b-0 md:py-8">
              <span className="display-type text-4xl italic text-primary-dark">0{index + 1}</span>
              <h3 className="mt-4 text-xl font-bold text-ink">{step.t}</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-ink/65">{step.d}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}