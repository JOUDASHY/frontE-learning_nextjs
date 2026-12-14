"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function PricingPage() {
  const { t } = useLang();

  return (
    <main className="page-enter">
      <section className="pricing-photo fullscreen-hero flex items-center bg-secondary text-white">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1fr_0.7fr] lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">LinguaHub <span className="mx-2 text-white/40">/</span> {t.nav.pricing}</p>
            <h1 className="display-type mt-5 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{t.pricing.title}</h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/75 sm:text-lg">{t.pricing.sub}</p>
          </div>
          <div className="border-l-2 border-primary bg-ink/30 px-6 py-6 backdrop-blur-sm sm:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-white/70">{t.pricing.course}</p>
            <p className="display-type mt-2 text-5xl text-primary sm:text-6xl">{t.pricing.price}</p>
            <p className="mt-1 text-sm text-white/75">{t.pricing.unit}</p>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">{t.pricing.detail}</p>
            <Link href="/enroll" className="mt-7 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-white">
              {t.pricing.cta}<span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
      <div className="mt-7 flex flex-col justify-between gap-3 border-t border-ink/10 pt-5 text-xs leading-5 text-ink/55 sm:flex-row">
        <p>{t.pricing.detail}</p>
        <p>{t.schedule.note}</p>
      </div>
    </main>
  );
}