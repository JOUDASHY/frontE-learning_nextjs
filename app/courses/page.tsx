"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { ProgramSection, TeachersSection, FaqSection, FinalCtaSection } from "@/components/ContentSections";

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
    <main className="page-enter bg-white">
      <header className="courses-photo fullscreen-hero flex items-center bg-ink text-white">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1fr_auto] lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">LinguaHub <span className="mx-2 text-white/40">/</span> {t.nav.courses}</p>
            <h1 className="display-type mt-5 text-5xl leading-[1.0] sm:text-6xl lg:text-7xl">{t.courses.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">{t.courses.sub}</p>
            <Link href="/schedule" className="mt-9 inline-flex items-center gap-4 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white shadow-[0_14px_35px_rgba(184,145,31,0.25)] transition hover:-translate-y-0.5 hover:bg-secondary">
              {t.nav.schedule}<span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="hidden border-l border-primary/60 bg-black/20 px-6 py-5 backdrop-blur-sm md:block">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Langues</p>
            <p className="mt-3 text-sm leading-8 text-white/80">{t.courses.items.en}<br />{t.courses.items.es}<br />{t.courses.items.fr}</p>
          </div>
        </div>
      </header>

      <section className="bg-white px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((course, index) => (
              <article key={course.key} className="course-tile group rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_8px_25px_rgba(23,35,31,0.04)]">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary-light text-3xl ring-1 ring-secondary/10">{course.flag}</span>
                  <span className="pt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary-dark">0{index + 1}</span>
                </div>
                <h2 className="display-type mt-6 text-3xl text-ink">{t.courses.items[course.key]}</h2>
                <div className="mt-6 flex items-end justify-between gap-3 border-t border-ink/10 pt-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-secondary">{course.level}</p>
                    <p className="mt-2 text-sm text-ink/55">{course.lessons} {t.courses.lessons}</p>
                  </div>
                  <Link href="/enroll" aria-label={`${t.courses.cta}: ${t.courses.items[course.key]}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-lg text-white transition group-hover:bg-secondary group-hover:-translate-y-0.5">→</Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col justify-between gap-5 rounded-2xl border border-primary/25 bg-primary-light px-6 py-7 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">Prêt ?</p>
              <p className="display-type mt-2 text-2xl text-ink sm:text-3xl">{t.method.title}</p>
            </div>
            <Link href="/enroll" className="inline-flex items-center gap-3 rounded-full bg-secondary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-ink">
              {t.hero.cta1}<span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <ProgramSection />
      <TeachersSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
