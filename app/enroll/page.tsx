"use client";

import Image from "next/image";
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
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <figure>
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-secondary-light">
              <Image src="/tolotra2.jpeg" alt="Tolotra" fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover object-[50%_40%]" />
            </div>
            <figcaption className="flex items-baseline justify-between gap-4 bg-ink px-6 py-5 text-white">
              <span className="display-type text-3xl text-primary">Tolotra</span>
              <span className="text-sm text-white/75">{t.courses.items.en}, {t.courses.items.es.toLowerCase()}</span>
            </figcaption>
          </figure>
          <div className="lg:pt-6">
            <SectionTitle title={t.steps.title} />
            <ol className="mt-12 border-t border-ink/15">
              {t.steps.items.map((step, index) => (
                <li key={step.t} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-ink/15 py-7">
                  <span className={`display-type text-4xl ${index === 1 ? "text-primary-dark" : "text-secondary"}`}>{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-ink">{step.t}</h3>
                    <p className="mt-2 leading-7 text-ink/65">{step.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/contact" className="btn btn-primary">{t.cta.btn}</Link>
              <Link href="/courses" className="text-link text-secondary">{t.nav.courses}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
