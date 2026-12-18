"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import PageHero, { SectionTitle } from "@/components/PageHero";

export default function EnrollPage() {
  const { t } = useLang();

  return (
    <main className="bg-white">
      <PageHero
        bg="bg-enroll"
        title={t.cta.title}
        sub={t.cta.sub}
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">{t.cta.btn}</Link>
            <Link href="/pricing" className="text-link text-white hover:!text-primary">{t.pricing.price} {t.pricing.unit}</Link>
          </>
        }
      />

      <section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title={t.steps.title} />
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {t.steps.items.map((step, index) => (
              <li key={step.t} className={`border-t-2 pt-6 ${index === 1 ? "border-primary" : "border-secondary"}`}>
                <span className="display-type text-6xl text-ink/20">{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold text-ink">{step.t}</h3>
                <p className="mt-3 leading-7 text-ink/65">{step.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14">
            <Link href="/courses" className="text-link text-secondary">{t.nav.courses}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
