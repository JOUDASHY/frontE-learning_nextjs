"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

const COURSES = [
  { key: "en", flag: "🇬🇧", level: "A1 → C2", lessons: 140 },
  { key: "es", flag: "🇪🇸", level: "A1 → C1", lessons: 120 },
  { key: "fr", flag: "🇫🇷", level: "A1 → C2", lessons: 130 },
  { key: "de", flag: "🇩🇪", level: "A1 → B2", lessons: 100 },
  { key: "it", flag: "🇮🇹", level: "A1 → B2", lessons: 90 },
  { key: "ar", flag: "🇸🇦", level: "A1 → B1", lessons: 80 },
] as const;

export default function CoursesPage() {
  const { t } = useLang();

  return (
    <main className="page-enter">
      <header className="courses-photo fullscreen-hero flex items-center bg-secondary text-white">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1fr_auto] lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">LinguaHub <span className="mx-2 text-white/40">/</span> {t.nav.courses}</p>
            <h1 className="display-type mt-5 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{t.courses.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">{t.courses.sub}</p>
            <Link href="/schedule" className="mt-8 inline-flex items-center gap-4 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-white">
              {t.nav.schedule}<span aria-hidden="true">↗</span>
            </Link>
          </div>
          <p className="hidden border-l border-white/50 pb-1 pl-5 text-sm leading-7 text-white/80 md:block">{t.courses.items.en}<br />{t.courses.items.es}<br />{t.courses.items.fr}</p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16 lg:px-12">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {COURSES.map((course, index) => (
          <article key={course.key} className="course-tile group border border-ink/10 bg-white p-5">
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-sm bg-[#f0f3eb] text-3xl">{course.flag}</span>
              <span className="pt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-primary-dark">0{index + 1}</span>
            </div>
            <h2 className="display-type mt-5 text-2xl text-ink">{t.courses.items[course.key]}</h2>
            <div className="mt-4 flex items-end justify-between gap-3 border-t border-ink/10 pt-4">
              <div>
                <p className="text-xs font-bold text-secondary">{course.level}</p>
                <p className="mt-1 text-xs text-ink/55">{course.lessons} {t.courses.lessons}</p>
              </div>
              <Link href="/enroll" aria-label={`${t.courses.cta}: ${t.courses.items[course.key]}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-lg text-ink transition group-hover:bg-secondary group-hover:text-white">↗</Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-col justify-between gap-5 border-t border-ink/15 pt-7 sm:flex-row sm:items-center">
        <p className="display-type text-2xl text-ink">{t.method.title}</p>
        <Link href="/enroll" className="inline-flex items-center gap-3 text-sm font-bold text-secondary hover:text-secondary-dark">
          {t.hero.cta1}<span aria-hidden="true">↗</span>
        </Link>
      </div>
      </section>
    </main>
  );
}