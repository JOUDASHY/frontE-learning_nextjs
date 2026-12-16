"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export function AdvantagesSection() {
  const { t } = useLang();
  return (
    <section className="border-y border-ink/10 bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{t.advantages.eyebrow}</p>
            <h2 className="display-type mt-4 text-4xl leading-[1.05] text-ink sm:text-5xl">{t.advantages.title}</h2>
            <p className="mt-5 max-w-md text-base leading-8 text-ink/65">{t.advantages.sub}</p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-secondary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-ink">
              {t.nav.contact}<span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {t.advantages.items.map((item, index) => (
              <article key={item.t} className="bg-white p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-light text-sm font-extrabold text-secondary">0{index + 1}</span>
                  <span className="h-px w-10 bg-primary" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">{item.t}</h3>
                <p className="mt-2 text-sm leading-7 text-ink/65">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProgramSection() {
  const { t } = useLang();
  return (
    <section className="review-band px-5 py-16 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{t.program.eyebrow}</p>
          <h2 className="display-type mt-4 text-4xl leading-[1.05] text-ink sm:text-5xl">{t.program.title}</h2>
          <p className="mt-5 text-base leading-8 text-ink/65">{t.program.sub}</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.program.items.map((item, index) => (
            <article key={item.t} className="surface-panel rounded-2xl p-7 shadow-[0_12px_35px_rgba(23,35,31,0.05)]">
              <span className="display-type text-5xl italic text-primary">0{index + 1}</span>
              <h3 className="mt-5 display-type text-2xl text-ink">{item.t}</h3>
              <p className="mt-4 text-sm leading-7 text-ink/65">{item.d}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border-l-4 border-primary bg-white px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="max-w-2xl text-sm leading-7 text-ink/70">{t.program.outcome}</p>
          <Link href="/courses" className="shrink-0 text-sm font-bold text-secondary hover:text-primary-dark">{t.nav.courses} →</Link>
        </div>
      </div>
    </section>
  );
}

export function TeachersSection() {
  const { t } = useLang();
  return (
    <section className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div className="rounded-2xl bg-secondary p-8 text-white sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{t.teachers.eyebrow}</p>
          <h2 className="display-type mt-4 text-4xl leading-[1.05] sm:text-5xl">{t.teachers.title}</h2>
          <p className="mt-5 text-base leading-8 text-white/80">{t.teachers.sub}</p>
          <div className="mt-9 grid grid-cols-3 gap-3 border-t border-white/20 pt-6">
            <div><p className="display-type text-2xl text-primary sm:text-3xl">{t.teachers.card1.v}</p><p className="mt-1 text-xs text-white/70">{t.teachers.card1.l}</p></div>
            <div><p className="display-type text-2xl text-primary sm:text-3xl">{t.teachers.card2.v}</p><p className="mt-1 text-xs text-white/70">{t.teachers.card2.l}</p></div>
            <div><p className="display-type text-2xl text-primary sm:text-3xl">{t.teachers.card3.v}</p><p className="mt-1 text-xs text-white/70">{t.teachers.card3.l}</p></div>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-base leading-9 text-ink/75 sm:text-lg">{t.teachers.text}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.method.features.slice(0, 2).map((feature) => (
              <div key={feature.t} className="border-t border-ink/10 pt-5">
                <span className="text-2xl" aria-hidden="true">{feature.icon}</span>
                <h3 className="mt-3 font-bold text-ink">{feature.t}</h3>
                <p className="mt-2 text-sm leading-7 text-ink/65">{feature.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const { t } = useLang();
  return (
    <section className="review-band px-5 py-16 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{t.faq.eyebrow}</p>
          <h2 className="display-type mt-4 text-4xl leading-[1.05] text-ink sm:text-5xl">{t.faq.title}</h2>
          <p className="mt-5 text-base leading-8 text-ink/65">{t.faq.sub}</p>
        </div>
        <div className="mt-12 grid gap-x-10 md:grid-cols-2">
          {t.faq.items.map((item) => (
            <article key={item.q} className="border-t border-ink/10 py-6">
              <h3 className="text-base font-bold text-ink">{item.q}</h3>
              <p className="mt-3 text-sm leading-7 text-ink/65">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  const { t } = useLang();
  return (
    <section className="bg-secondary px-5 py-16 text-white sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{t.finalCta.eyebrow}</p>
          <h2 className="display-type mt-4 text-4xl leading-[1.05] sm:text-5xl">{t.finalCta.title}</h2>
          <p className="mt-5 text-base leading-8 text-white/80">{t.finalCta.sub}</p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.1em] text-primary">{t.finalCta.note}</p>
        </div>
        <Link href="/enroll" className="inline-flex shrink-0 items-center gap-4 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-secondary">
          {t.cta.btn}<span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export function GallerySection() {
  const { t } = useLang();
  return (
    <section className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{t.gallery.eyebrow}</p>
          <h2 className="display-type mt-4 text-4xl leading-[1.05] text-ink sm:text-5xl">{t.gallery.title}</h2>
          <p className="mt-5 text-base leading-8 text-ink/65">{t.gallery.sub}</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {t.gallery.items.map((item) => (
            <article key={item.t} className="group overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_12px_35px_rgba(23,35,31,0.06)]">
              <div className={`visual-photo h-64 sm:h-72 ${item.cls}`} aria-hidden="true" />
              <div className="p-6">
                <h3 className="display-type text-2xl text-ink">{item.t}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/65">{item.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
