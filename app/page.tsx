"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import PageHero, { ImageBand, SectionTitle } from "@/components/PageHero";
import { LanguageCards, GallerySection, TeachersSection, FinalCtaSection } from "@/components/ContentSections";

export default function Home() {
  const { t } = useLang();
  const [featured, ...otherReviews] = t.reviews.items;

  return (
    <main className="bg-white">
      <PageHero
        bg="bg-home"
        title={
          <>
            {t.hero.title1} <span className="italic text-primary">{t.hero.title2}</span>
          </>
        }
        sub={t.hero.sub}
        actions={
          <>
            <Link href="/enroll" className="btn btn-primary">{t.hero.cta1}</Link>
            <Link href="/courses" className="text-link text-white hover:!text-primary">{t.hero.cta2}</Link>
          </>
        }
        aside={
          <div className="hidden w-80 gap-3 lg:grid">
            <p className="display-type bg-white px-6 py-5 text-2xl text-ink">Hello, how are you?</p>
            <p className="display-type ml-12 bg-primary px-6 py-5 text-2xl text-ink">Hola, ¿qué tal?</p>
          </div>
        }
      />

      {/* Chiffres */}
      <section className="border-b border-ink/10 bg-white px-5 sm:px-8 lg:px-12">
        <dl className="mx-auto grid max-w-7xl grid-cols-3">
          {t.stats.map((stat, i) => (
            <div key={stat.l} className={`flex flex-col-reverse py-8 sm:py-10 ${i > 0 ? "border-l border-ink/10 pl-4 sm:pl-8" : ""}`}>
              <dt className="mt-2 text-sm text-ink/60">{stat.l}</dt>
              <dd className="display-type text-3xl text-secondary sm:text-5xl">{stat.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Langues */}
      <section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title={t.courses.title} sub={t.courses.sub} />
          <LanguageCards className="mt-14" />
        </div>
      </section>

      {/* Méthode */}
      <section className="bg-cream px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="photo photo-online min-h-[22rem] lg:min-h-full" role="presentation" />
          <div>
            <SectionTitle title={t.method.title} sub={t.method.sub} />
            <ol className="mt-10 border-t border-ink/15">
              {t.method.features.map((feature, index) => (
                <li key={feature.t} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink/15 py-6">
                  <span className="display-type text-2xl text-primary-dark">{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-ink">{feature.t}</h3>
                    <p className="mt-2 leading-7 text-ink/65">{feature.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href="/courses" className="btn btn-secondary mt-10">{t.nav.courses}</Link>
          </div>
        </div>
      </section>

      {/* Bandeau plein écran */}
      <ImageBand bg="bg-band">
        <div className="max-w-3xl">
          <p className="display-type text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">
            Hello. Hola.
            <span className="block italic text-primary">Bonjour.</span>
          </p>
          <p className="mt-8 max-w-xl text-lg leading-8 text-white/85">{t.gallery.items[2].d}</p>
          <Link href="/enroll" className="btn btn-primary mt-10">{t.cta.btn}</Link>
        </div>
      </ImageBand>

      {/* Avis */}
      <section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="display-type text-4xl leading-[1.05] text-ink sm:text-5xl">{t.reviews.title}</h2>
          <figure className="mt-14 grid gap-8 border-t border-ink/15 pt-12 lg:grid-cols-[1fr_16rem]">
            <blockquote className="display-type text-3xl leading-[1.3] text-ink sm:text-4xl">« {featured.text} »</blockquote>
            <figcaption className="lg:border-l lg:border-ink/15 lg:pl-8">
              <span className="block font-semibold text-ink">{featured.name}</span>
              <span className="mt-1 block text-ink/60">{featured.role}</span>
            </figcaption>
          </figure>
          <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
            {otherReviews.map((review) => (
              <figure key={review.name} className="border-t border-ink/15 pt-8">
                <blockquote className="display-type text-xl leading-9 text-ink/85">« {review.text} »</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-semibold text-ink">{review.name}</span>
                  <span className="text-ink/55">, {review.role.toLowerCase()}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <GallerySection />
      <TeachersSection />
      <FinalCtaSection />
    </main>
  );
}
