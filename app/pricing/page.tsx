"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import PageHero, { SectionTitle } from "@/components/PageHero";
import { FaqSection } from "@/components/ContentSections";

export default function PricingPage() {
  const { t } = useLang();

  const priceCard = (
    <div className="w-full max-w-md bg-white p-8 sm:p-10">
      <p className="font-semibold text-secondary">{t.pricing.course}</p>
      <p className="display-type mt-4 whitespace-nowrap text-6xl text-ink sm:text-7xl">{t.pricing.price}</p>
      <p className="mt-2 text-ink/60">{t.pricing.unit}</p>
      <ul className="mt-8 border-t border-ink/15">
        {t.pricingMore.items.map((item) => (
          <li key={item.t} className="border-b border-ink/15 py-3 text-ink/80">{item.t}</li>
        ))}
      </ul>
      <Link href="/enroll" className="btn btn-primary mt-8 w-full">{t.pricing.cta}</Link>
      <p className="mt-4 text-sm text-ink/55">{t.pricing.detail}</p>
    </div>
  );

  return (
    <main className="bg-white">
      <PageHero bg="bg-pricing" title={t.pricing.title} sub={t.pricing.sub} aside={priceCard} />

      <section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionTitle title={t.pricingMore.title} sub={t.pricingMore.sub} />
          <div>
            <dl className="border-t border-ink/15">
              {t.pricingMore.items.map((item) => (
                <div key={item.t} className="grid gap-2 border-b border-ink/15 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                  <dt className="font-semibold text-ink">{item.t}</dt>
                  <dd className="leading-7 text-ink/65">{item.d}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 border-l-4 border-primary pl-6 leading-7 text-ink/75">{t.pricingMore.note}</p>
          </div>
        </div>
      </section>
      <FaqSection />
    </main>
  );
}
