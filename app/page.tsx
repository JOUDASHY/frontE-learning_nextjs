"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function Home() {
  const { t } = useLang();

  return (
    <main>
      <section className="hero-photo fullscreen-hero flex items-center bg-ink text-white">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 md:grid-cols-[1fr_auto] md:gap-14 lg:px-12">
          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              {t.hero.badge}
            </span>
            <h1 className="display-type mt-4 text-[2.8rem] leading-[1.04] text-white sm:mt-5 sm:text-6xl lg:text-[4.45rem]">
              {t.hero.title1} <span className="block italic text-primary">{t.hero.title2}</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/75 sm:mt-6 sm:text-lg sm:leading-8">{t.hero.sub}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <Link href="/enroll" className="rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-ink shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-white">
                {t.hero.cta1}<span className="ml-3" aria-hidden="true">↗</span>
              </Link>
              <Link href="/courses" className="rounded-full border border-white/35 px-6 py-3.5 text-sm font-bold text-white transition hover:border-primary hover:text-primary">
                {t.hero.cta2}
              </Link>
            </div>
            <div className="mt-6 hidden items-center gap-3 text-sm sm:flex sm:mt-8">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-[#d7e2d5] text-xs text-ink">AM</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-[#e7f2ec] text-xs text-ink">JL</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-[#eadf9c] text-xs text-ink">SK</span>
              </div>
              <span className="text-white/75"><strong className="text-white">{t.stats[0].v}</strong> {t.stats[0].l.toLowerCase()}</span>
            </div>
          </div>

          <div className="hidden border-l border-white/45 pb-2 pl-6 text-white md:block">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{t.courses.items.es}</p>
            <p className="display-type mt-2 text-3xl">Hola, ¿qué tal?</p>
            <p className="mt-2 text-sm text-white/70">{t.stats[3].v} · {t.stats[3].l}</p>
          </div>
        </div>
      </section>

      <section className="stat-band text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/15 px-5 py-5 sm:grid-cols-4 sm:px-8 md:px-12 md:py-7">
          {t.stats.map((stat) => (
            <div key={stat.l} className="px-2 py-2 text-center first:pl-0 last:pr-0 sm:px-3 md:px-6">
              <p className="display-type text-2xl text-[#e4c542] sm:text-3xl md:text-4xl">{stat.v}</p>
              <p className="mt-1 text-xs text-white/75 sm:text-sm">{stat.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="method-band px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">LinguaHub</p>
              <h2 className="display-type mt-4 text-4xl leading-tight text-ink sm:text-5xl">{t.method.title}</h2>
              <p className="mt-4 max-w-sm leading-7 text-ink/65">{t.method.sub}</p>
              <Link href="/courses" className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-secondary hover:text-secondary-dark">
                {t.nav.courses}<span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2">
              {t.method.features.map((feature, index) => (
                <article key={feature.t} className={`border-t border-ink/15 py-6 ${index % 2 === 0 ? "sm:mr-6" : "sm:ml-6"}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl" aria-hidden="true">{feature.icon}</span>
                    <h3 className="font-bold text-ink">{feature.t}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-ink/65">{feature.d}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="review-band px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="display-type max-w-xl text-4xl leading-tight text-ink sm:text-5xl">{t.reviews.title}</h2>
            <p className="text-sm font-bold text-secondary">★★★★★ <span className="ml-2 text-ink">{t.stats[3].v}</span></p>
          </div>
          <div className="mt-9 grid gap-8 md:grid-cols-3 md:gap-0">
            {t.reviews.items.map((review, index) => (
              <figure key={review.name} className={`border-t border-ink/20 pt-5 md:px-7 ${index === 0 ? "md:pl-0" : "md:border-l"}`}>
                <blockquote className="display-type text-xl leading-8 text-ink">“{review.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white">{review.name[0]}</span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{review.name}</span>
                    <span className="mt-0.5 block text-xs text-ink/55">{review.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}