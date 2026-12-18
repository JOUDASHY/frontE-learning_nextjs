"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { SectionTitle } from "@/components/PageHero";

const LANGUAGES = [
  { key: "en", flag: "gb", city: "London", photo: "photo-london", hello: "Hello, how are you?", level: "A1 → C2", lessons: 140, tone: "bg-secondary text-white" },
  { key: "es", flag: "es", city: "Madrid", photo: "photo-madrid", hello: "Hola, ¿qué tal?", level: "A1 → C1", lessons: 120, tone: "bg-primary text-ink" },
] as const;

/** Les deux langues, avec photo de ville. */
export function LanguageCards({ className = "" }: { className?: string }) {
  const { t } = useLang();
  return (
    <div className={`grid gap-px bg-ink/10 md:grid-cols-2 ${className}`}>
      {LANGUAGES.map((l) => (
        <Link key={l.key} href="/enroll" className={`group flex flex-col ${l.tone}`}>
          <div className="relative h-72 overflow-hidden sm:h-96">
            <div className={`photo absolute inset-0 transition duration-700 group-hover:scale-[1.03] ${l.photo}`} aria-hidden="true" />
            <span className="absolute bottom-0 left-0 inline-flex items-center gap-2 bg-white px-4 py-2 text-sm font-semibold text-ink">
              <img src={`https://flagcdn.com/w40/${l.flag}.png`} alt="" width={20} height={14} className="h-3.5 w-5 object-cover" />
              {l.city}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-8 sm:p-10">
            <h3 className="display-type text-4xl sm:text-5xl">{t.courses.items[l.key]}</h3>
            <p className="display-type mt-2 text-xl italic opacity-80">« {l.hello} »</p>
            <dl className="mt-8 grid grid-cols-2 gap-6 text-sm">
              <div>
                <dt className="opacity-70">{t.courses.level}</dt>
                <dd className="mt-1 text-lg font-semibold">{l.level}</dd>
              </div>
              <div>
                <dt className="opacity-70">{t.courses.lessons}</dt>
                <dd className="mt-1 text-lg font-semibold">{l.lessons}</dd>
              </div>
            </dl>
            <span className="text-link mt-8 self-start">{t.courses.cta}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function AdvantagesSection() {
  const { t } = useLang();
  return (
    <section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionTitle title={t.advantages.title} sub={t.advantages.sub} />
          <Link href="/contact" className="btn btn-secondary mt-8">{t.nav.contact}</Link>
        </div>
        <ol className="border-t border-ink/15">
          {t.advantages.items.map((item, index) => (
            <li key={item.t} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink/15 py-7 sm:grid-cols-[4rem_1fr]">
              <span className="display-type text-2xl text-primary-dark">{index + 1}</span>
              <div>
                <h3 className="text-xl font-semibold text-ink">{item.t}</h3>
                <p className="mt-2 leading-7 text-ink/65">{item.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ProgramSection() {
  const { t } = useLang();
  return (
    <section className="bg-cream px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title={t.program.title} sub={t.program.sub} />
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.program.items.map((item, index) => (
            <li key={item.t} className={`border-t-2 pt-6 ${index === 1 ? "border-primary" : "border-secondary"}`}>
              <span className="display-type text-6xl text-ink/20">{index + 1}</span>
              <h3 className="display-type mt-4 text-3xl text-ink">{item.t}</h3>
              <p className="mt-4 leading-7 text-ink/65">{item.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-14 max-w-2xl border-l-4 border-primary pl-6 text-lg leading-8 text-ink/80">
          {t.program.outcome}{" "}
          <Link href="/courses" className="text-link text-secondary">{t.nav.courses}</Link>
        </p>
      </div>
    </section>
  );
}

export function TeachersSection() {
  const { t } = useLang();
  return (
    <section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <figure>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-secondary-light">
              <Image src="/tolotra1.jpeg" alt="Tolotra" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_35%]" />
            </div>
            <figcaption className="flex items-baseline justify-between gap-4 bg-ink px-6 py-5 text-white">
              <span className="display-type text-3xl text-primary">Tolotra</span>
              <span className="text-sm text-white/75">{t.courses.items.en}, {t.courses.items.es.toLowerCase()}</span>
            </figcaption>
          </figure>
        </div>
        <div>
          <SectionTitle title={t.teachers.title} sub={t.teachers.sub} />
          <p className="display-type mt-8 text-2xl leading-10 text-ink/85">{t.teachers.text}</p>
          <ul className="mt-10 border-t border-ink/15">
            {t.method.features.slice(0, 2).map((feature) => (
              <li key={feature.t} className="border-b border-ink/15 py-5">
                <span className="block font-semibold text-ink">{feature.t}</span>
                <span className="mt-1 block leading-7 text-ink/65">{feature.d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const { t } = useLang();
  return (
    <section className="bg-cream px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionTitle title={t.faq.title} sub={t.faq.sub} />
          <p className="mt-8 text-ink/70">
            <Link href="/contact" className="text-link text-secondary">{t.nav.contact}</Link>
          </p>
        </div>
        <div className="border-t border-ink/15">
          {t.faq.items.map((item, i) => (
            <details key={item.q} className="group border-b border-ink/15" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg font-semibold text-ink transition hover:text-secondary [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="display-type mt-[-0.15rem] text-3xl leading-none text-primary-dark transition group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-7 leading-7 text-ink/70">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  const { t } = useLang();
  return (
    <section className="grid bg-secondary text-white lg:grid-cols-2">
      <div className="px-5 py-20 sm:px-12 md:py-28 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]">
        <div className="max-w-xl">
          <h2 className="display-type text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{t.finalCta.title}</h2>
          <p className="mt-6 text-lg leading-8 text-white/85">{t.finalCta.sub}</p>
          <Link href="/enroll" className="btn btn-primary mt-10 hover:!bg-white hover:!text-ink">{t.cta.btn}</Link>
          <ul className="mt-10 grid gap-2 border-t border-white/20 pt-6 text-white/80 sm:grid-cols-3">
            {t.finalCta.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="photo photo-friends min-h-[22rem]" role="presentation" />
    </section>
  );
}

export function GallerySection() {
  const { t } = useLang();
  const layout = ["md:col-span-7", "md:col-span-5 md:mt-24", "md:col-span-5", "md:col-span-7"];
  return (
    <section className="bg-cream px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title={t.gallery.title} sub={t.gallery.sub} />
        <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-12">
          {t.gallery.items.map((item, i) => (
            <figure key={item.t} className={layout[i % layout.length]}>
              <div className={`photo aspect-[4/3] w-full ${item.cls}`} aria-hidden="true" />
              <figcaption className="mt-5 max-w-md">
                <h3 className="display-type text-2xl text-ink">{item.t}</h3>
                <p className="mt-2 leading-7 text-ink/65">{item.d}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
