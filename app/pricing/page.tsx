"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { AdvantagesSection, FaqSection, FinalCtaSection } from "@/components/ContentSections";

export default function PricingPage() {
  const { t } = useLang();

  return (
    <main className="page-enter bg-white">
      <section className="pricing-photo fullscreen-hero flex items-center bg-ink text-white">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1fr_0.75fr] lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">LinguaHub <span className="mx-2 text-white/40">/</span> {t.nav.pricing}</p>
            <h1 className="display-type mt-5 text-5xl leading-[1.0] sm:text-6xl lg:text-7xl">{t.pricing.title}</h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/80 sm:text-lg">{t.pricing.sub}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4 text-sm text-white/75">
              <span className="border-l-2 border-primary pl-4">01 · {t.courses.lessons}</span>
              <span className="border-l-2 border-primary pl-4">02 · {t.pricing.unit}</span>
              <span className="border-l-2 border-primary pl-4">03 · {t.nav.enroll}</span>
            </div>
          </div>
          <div className="surface-panel relative rounded-2xl border-l-4 border-l-primary bg-white p-8 shadow-[0_20px_55px_rgba(23,35,31,0.15)] sm:p-10">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/60">{t.pricing.course}</p>
              <span className="rounded-full bg-primary-light px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-dark">Populaire</span>
            </div>
            <p className="display-type mt-5 text-5xl text-secondary sm:text-6xl">{t.pricing.price}</p>
            <p className="mt-2 text-sm font-semibold text-ink/60">{t.pricing.unit}</p>
            <div className="my-7 h-px w-full bg-ink/10" />
            <p className="max-w-sm text-sm leading-7 text-ink/65">{t.pricing.detail}</p>
            <Link href="/enroll" className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-secondary">
              {t.pricing.cta}<span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-white px-5 pb-16 sm:px-8 lg:px-12">
        <div className="mx-auto mt-8 flex max-w-7xl flex-col justify-between gap-4 border-t border-ink/10 pt-6 text-sm leading-7 text-ink/60 sm:flex-row">
          <p>{t.pricing.detail}</p>
          <p className="border-l-2 border-primary/60 pl-4">{t.schedule.note}</p>
        </div>
      </section>
      <section className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{t.pricingMore.eyebrow}</p>
            <h2 className="display-type mt-4 text-4xl leading-[1.05] text-ink sm:text-5xl">{t.pricingMore.title}</h2>
            <p className="mt-5 text-base leading-8 text-ink/65">{t.pricingMore.sub}</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {t.pricingMore.items.map((item, index) => (
              <article key={item.t} className="flex gap-5 rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_8px_25px_rgba(23,35,31,0.04)]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light text-sm font-extrabold text-primary-dark">0{index + 1}</span>
                <div>
                  <h3 className="font-bold text-ink">{item.t}</h3>
                  <p className="mt-2 text-sm leading-7 text-ink/65">{item.d}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 border-l-4 border-primary bg-primary-light px-6 py-5 text-sm leading-7 text-ink/70">{t.pricingMore.note}</p>
        </div>
      </section>
      <AdvantagesSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
