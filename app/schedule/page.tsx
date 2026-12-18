"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import PageHero, { SectionTitle } from "@/components/PageHero";
import { AdvantagesSection } from "@/components/ContentSections";

const PERIOD_PHOTOS = ["photo-morning", "photo-noon", "photo-evening"];

export default function SchedulePage() {
  const { t } = useLang();
  const [selectedPeriod, setSelectedPeriod] = useState(0);

  return (
    <main className="bg-white text-ink">
      <PageHero
        bg="bg-schedule"
        title={t.schedule.title}
        sub={t.schedule.sub}
        actions={<Link href="/enroll" className="btn btn-primary">{t.hero.cta1}</Link>}
      >
        <p className="mt-10 max-w-md border-l-4 border-primary pl-5 text-white/85">{t.schedule.note}</p>
      </PageHero>

      <section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title={t.schedule.sub} />

          <div className="mt-14 grid gap-8 md:grid-cols-3" role="group" aria-label={t.nav.schedule}>
            {t.schedule.periods.map((period, index) => {
              const active = selectedPeriod === index;
              return (
                <button
                  key={period.title}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedPeriod(index)}
                  className="group text-left"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <span aria-hidden="true" className={`photo absolute inset-0 transition duration-700 group-hover:scale-[1.03] ${PERIOD_PHOTOS[index]} ${active ? "" : "opacity-80 grayscale-[35%]"}`} />
                  </span>
                  <span className={`block border-b-4 pb-5 pt-5 transition-colors ${active ? "border-primary" : "border-transparent group-hover:border-ink/15"}`}>
                    <span className={`display-type block text-3xl ${active ? "text-secondary" : "text-ink"}`}>{period.title}</span>
                    <span className="mt-2 block leading-7 text-ink/65">{period.text}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col justify-between gap-6 bg-ink px-7 py-8 text-white sm:flex-row sm:items-center sm:px-10">
            <p className="text-lg text-white/85">
              <span className="font-semibold text-primary">{t.schedule.periods[selectedPeriod].title}.</span> {t.schedule.note}
            </p>
            <Link href="/pricing" className="btn btn-primary shrink-0 hover:!bg-white hover:!text-ink">
              {t.pricing.price} {t.pricing.unit}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title={t.steps.title} />
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {t.steps.items.map((step, index) => (
              <li key={step.t} className="border-t-2 border-secondary pt-6">
                <span className="display-type text-6xl text-ink/20">{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold text-ink">{step.t}</h3>
                <p className="mt-3 leading-7 text-ink/65">{step.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <AdvantagesSection />
    </main>
  );
}
