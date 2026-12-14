"use client";

import { FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function ContactPage() {
  const { t } = useLang();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const mail = String(data.get("mail") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `${name}\n${mail}\n\n${message}`;
    window.location.href = `mailto:${t.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="page-enter">
      <section className="contact-photo fullscreen-hero flex items-center bg-secondary text-white">
        <div aria-hidden="true" className="absolute inset-0 z-0 bg-ink/65" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-14 sm:px-10 md:grid-cols-[1fr_0.75fr] md:px-12 lg:px-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{t.nav.contact}</p>
          <h1 className="display-type mt-3 max-w-2xl text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">{t.contact.title}</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/75">{t.contact.sub}</p>
          <a href={`mailto:${t.contact.email}`} className="mt-7 inline-flex break-all text-lg font-bold text-primary underline decoration-primary decoration-2 underline-offset-4 sm:text-xl">
            {t.contact.email}
          </a>
          <p className="mt-3 text-xs leading-5 text-white/55">{t.contact.note}</p>
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-white/20 bg-white/20 sm:max-w-md">
            <div className="bg-ink/55 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-primary">24h</p>
              <p className="mt-1 text-xs leading-5 text-white/75">{t.contact.response}</p>
            </div>
            <div className="bg-ink/55 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-primary">EN · ES · FR</p>
              <p className="mt-1 text-xs leading-5 text-white/75">{t.contact.languages}</p>
            </div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="w-full max-w-md bg-[#fbfaf5] px-5 py-6 text-ink sm:px-7 sm:py-7 md:justify-self-end">
          <div className="grid gap-4">
            <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-ink/70">
              {t.contact.name}
              <input required name="name" type="text" placeholder={t.contact.placeholders.name} className="h-11 border border-ink/15 bg-white px-3 text-sm font-normal normal-case tracking-normal text-ink outline-none transition placeholder:text-ink/35 focus:border-secondary focus:ring-2 focus:ring-secondary/10" />
            </label>
            <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-ink/70">
              {t.contact.mail}
              <input required name="mail" type="email" placeholder={t.contact.placeholders.mail} className="h-11 border border-ink/15 bg-white px-3 text-sm font-normal normal-case tracking-normal text-ink outline-none transition placeholder:text-ink/35 focus:border-secondary focus:ring-2 focus:ring-secondary/10" />
            </label>
            <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-ink/70">
              {t.contact.subject}
              <input required name="subject" type="text" placeholder={t.contact.placeholders.subject} className="h-11 border border-ink/15 bg-white px-3 text-sm font-normal normal-case tracking-normal text-ink outline-none transition placeholder:text-ink/35 focus:border-secondary focus:ring-2 focus:ring-secondary/10" />
            </label>
            <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-ink/70">
              {t.contact.message}
              <textarea required name="message" rows={4} placeholder={t.contact.placeholders.message} className="resize-none border border-ink/15 bg-white px-3 py-3 text-sm font-normal normal-case tracking-normal text-ink outline-none transition placeholder:text-ink/35 focus:border-secondary focus:ring-2 focus:ring-secondary/10" />
            </label>
          </div>
          <button type="submit" className="mt-5 inline-flex h-12 w-full items-center justify-center gap-3 bg-primary text-sm font-bold text-ink transition hover:bg-secondary hover:text-white">
            {t.contact.send}<span aria-hidden="true">↗</span>
          </button>
        </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16 lg:px-12">
        <div className="grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-secondary">{t.contact.nextTitle}</p>
            <h2 className="display-type mt-3 text-3xl leading-tight text-ink sm:text-4xl">{t.contact.next}</h2>
          </div>
          <div className="flex flex-col justify-between gap-5 border-l-2 border-primary pl-5 sm:flex-row sm:items-center">
            <p className="text-sm leading-6 text-ink/65">{t.pricing.price} · {t.pricing.unit}</p>
            <Link href="/enroll" className="inline-flex items-center gap-3 text-sm font-bold text-secondary hover:text-secondary-dark">
              {t.nav.enroll}<span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}