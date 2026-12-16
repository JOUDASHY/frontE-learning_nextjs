"use client";

import { FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { AdvantagesSection, FaqSection } from "@/components/ContentSections";

export default function ContactPage() {
  const { t } = useLang();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const mail = String(data.get("mail") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `${name}
${mail}

${message}`;
    window.location.href = `mailto:${t.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const fields = [
    { name: "name", label: t.contact.name, type: "text", placeholder: t.contact.placeholders.name },
    { name: "mail", label: t.contact.mail, type: "email", placeholder: t.contact.placeholders.mail },
    { name: "subject", label: t.contact.subject, type: "text", placeholder: t.contact.placeholders.subject },
  ];

  return (
    <main className="page-enter bg-white">
      <section className="contact-photo fullscreen-hero flex items-center bg-ink text-white">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-14 sm:px-10 md:grid-cols-[1fr_0.8fr] lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{t.nav.contact}</p>
            <h1 className="display-type mt-5 max-w-2xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{t.contact.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/80">{t.contact.sub}</p>
            <a href={`mailto:${t.contact.email}`} className="mt-8 inline-flex break-all border-b-2 border-primary pb-1 text-lg font-bold text-primary sm:text-xl">
              {t.contact.email}
            </a>
            <p className="mt-4 text-xs text-white/60">{t.contact.note}</p>
            <div className="mt-9 grid max-w-lg grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">24h</p>
                <p className="mt-2 text-xs leading-6 text-white/75">{t.contact.response}</p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">EN · ES · FR</p>
                <p className="mt-2 text-xs leading-6 text-white/75">{t.contact.languages}</p>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="surface-panel w-full max-w-lg rounded-2xl bg-white p-6 shadow-[0_24px_70px_rgba(23,35,31,0.16)] sm:p-8 md:justify-self-end">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm font-bold text-ink">{t.contact.label}</p>
              <span className="ml-4 h-px flex-1 bg-ink/10" />
            </div>
            <div className="grid gap-4">
              {fields.map((field) => (
                <label key={field.name} className="grid gap-2 text-xs font-bold uppercase tracking-[0.1em] text-ink/70">
                  {field.label}
                  <input required name={field.name} type={field.type} placeholder={field.placeholder} className="h-12 rounded-xl border border-ink/15 bg-white px-4 text-sm font-normal normal-case tracking-normal text-ink outline-none transition placeholder:text-ink/35 focus:border-secondary focus:ring-2 focus:ring-secondary/10" />
                </label>
              ))}
              <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.1em] text-ink/70">
                {t.contact.message}
                <textarea required name="message" rows={4} placeholder={t.contact.placeholders.message} className="resize-none rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm font-normal normal-case tracking-normal text-ink outline-none transition placeholder:text-ink/35 focus:border-secondary focus:ring-2 focus:ring-secondary/10" />
              </label>
            </div>
            <button type="submit" className="mt-6 inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-primary px-6 text-sm font-bold text-white transition hover:bg-secondary">
              {t.contact.send}<span aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 border-t border-ink/10 pt-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{t.contact.nextTitle}</p>
            <h2 className="display-type mt-4 text-3xl leading-tight text-ink sm:text-4xl">{t.contact.next}</h2>
          </div>
          <div className="flex flex-col justify-between gap-5 rounded-2xl border-l-4 border-primary bg-primary-light p-6 sm:flex-row sm:items-center sm:px-7">
            <p className="text-sm text-ink/70">{t.pricing.price} · {t.pricing.unit}</p>
            <Link href="/enroll" className="inline-flex items-center gap-3 text-sm font-bold text-secondary transition hover:text-primary-dark">
              {t.nav.enroll}<span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <AdvantagesSection />
      <FaqSection />
    </main>
  );
}
