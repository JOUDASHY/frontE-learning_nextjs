"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { AdvantagesSection, ProgramSection, TeachersSection, FaqSection, FinalCtaSection } from "@/components/ContentSections";

export default function Home() {
  const { t } = useLang();

  return (
    <main className="bg-white">
      <section className="hero-photo fullscreen-hero flex items-center bg-ink text-white">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.1fr_auto] md:gap-14 lg:px-12">
          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-3 rounded-full border border-primary/50 bg-black/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              {t.hero.badge}
            </span>
            <h1 className="display-type mt-6 text-[3rem] leading-[0.98] text-white sm:mt-7 sm:text-6xl lg:text-[4.9rem]">
              {t.hero.title1}
              <span className="mt-2 block italic text-primary">{t.hero.title2}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">{t.hero.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/enroll" className="rounded-full bg-primary px-7 py-4 text-sm font-bold text-white shadow-[0_14px_35px_rgba(184,145,31,0.25)] transition hover:-translate-y-0.5 hover:bg-secondary">
                {t.hero.cta1}
                <span className="ml-3" aria-hidden="true">→</span>
              </Link>
              <Link href="/courses" className="rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white transition hover:border-primary hover:bg-white/20 hover:text-primary">
                {t.hero.cta2}
              </Link>
            </div>
            <div className="mt-10 hidden items-center gap-4 text-sm sm:flex">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-secondary-light text-xs font-semibold text-secondary ring-1 ring-black/5">AM</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-primary-light text-xs font-semibold text-primary-dark ring-1 ring-black/5">JL</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-primary text-xs font-bold text-white">SK</span>
              </div>
              <span className="text-white/75"><strong className="text-white">{t.stats[0].v}</strong> {t.stats[0].l.toLowerCase()}</span>
            </div>
          </div>

          <div className="hidden border-l border-primary/60 bg-black/20 px-7 py-6 backdrop-blur-sm md:block">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{t.courses.items.es}</p>
            <p className="display-type mt-3 text-4xl leading-tight text-white">Hola,</p>
            <p className="display-type text-4xl leading-tight text-white/90">¿qué tal?</p>
            <div className="mt-6 h-px w-16 bg-primary/70" />
            <p className="mt-5 text-sm text-white/70">{t.stats[3].v} · {t.stats[3].l}</p>
          </div>
        </div>
      </section>

      <section className="stat-band text-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-ink/10 px-5 sm:grid-cols-4 sm:divide-y-0 sm:px-8 md:px-12">
          {t.stats.map((stat) => (
            <div key={stat.l} className="px-3 py-6 text-center sm:px-4 md:px-6 md:py-8">
              <p className="display-type text-3xl text-secondary sm:text-4xl md:text-5xl">{stat.v}</p>
              <p className="mt-2 text-xs tracking-wide text-ink/70 sm:text-sm">{stat.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="method-band px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">LinguaHub</p>
              <h2 className="display-type mt-4 text-4xl leading-[1.05] text-ink sm:text-5xl">{t.method.title}</h2>
              <p className="mt-5 max-w-sm text-base leading-8 text-ink/65">{t.method.sub}</p>
              <Link href="/courses" className="mt-8 inline-flex items-center gap-3 rounded-full border border-secondary/30 px-5 py-3 text-sm font-bold text-secondary transition hover:bg-secondary hover:text-white">
                {t.nav.courses}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 sm:gap-x-8">
              {t.method.features.map((feature, index) => (
                <article key={feature.t} className="group border-t border-ink/10 py-7">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary-light text-2xl ring-1 ring-secondary/15" aria-hidden="true">{feature.icon}</span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-dark">0{index + 1}</p>
                      <h3 className="mt-1 text-lg font-bold text-ink">{feature.t}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-ink/65">{feature.d}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="review-band px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">Avis</p>
              <h2 className="display-type mt-4 max-w-2xl text-4xl leading-[1.05] text-ink sm:text-5xl">{t.reviews.title}</h2>
            </div>
            <div className="inline-flex items-center gap-3 rounded-full border border-primary/30 bg-primary-light px-4 py-2">
              <span className="text-sm font-bold tracking-[0.18em] text-primary-dark">★★★★★</span>
              <span className="text-sm font-semibold text-ink">{t.stats[3].v}</span>
            </div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {t.reviews.items.map((review) => (
              <figure key={review.name} className="surface-panel flex h-full flex-col rounded-2xl p-7 shadow-[0_12px_35px_rgba(23,35,31,0.06)]">
                <div className="text-sm tracking-[0.18em] text-primary">★★★★★</div>
                <blockquote className="display-type mt-5 text-[1.35rem] leading-9 text-ink/90">“{review.text}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-ink/10 pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-sm font-extrabold text-white">{review.name[0]}</span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{review.name}</span>
                    <span className="mt-1 block text-xs text-ink/55">{review.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <AdvantagesSection />
      <ProgramSection />
      <TeachersSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
