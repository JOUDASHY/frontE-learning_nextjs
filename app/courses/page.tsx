"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import PageHero from "@/components/PageHero";
import { LanguageCards, ProgramSection } from "@/components/ContentSections";

export default function CoursesPage() {
  const { t } = useLang();

  return (
    <main className="bg-white">
      <PageHero
        bg="bg-courses"
        title={t.courses.title}
        sub={t.courses.sub}
        actions={
          <>
            <Link href="/enroll" className="btn btn-primary">{t.hero.cta1}</Link>
            <Link href="/schedule" className="text-link text-white hover:!text-primary">{t.nav.schedule}</Link>
          </>
        }
      />

      <section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <LanguageCards />

          <div className="mt-16 grid gap-6 border-t border-ink/15 pt-10 md:grid-cols-[1fr_auto] md:items-center">
            <p className="display-type max-w-2xl text-3xl leading-tight text-ink">{t.method.title}</p>
            <Link href="/enroll" className="btn btn-secondary justify-self-start">{t.hero.cta1}</Link>
          </div>
        </div>
      </section>
      <ProgramSection />
    </main>
  );
}
