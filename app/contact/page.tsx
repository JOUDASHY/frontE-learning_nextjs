"use client";

import { FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import PageHero, { SectionTitle } from "@/components/PageHero";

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

  const form = (
    <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white p-7 sm:p-9">
      <p className="display-type text-3xl text-ink">{t.contact.label}</p>
      <div className="mt-6 grid gap-5">
        {fields.map((field) => (
          <label key={field.name} className="grid gap-2 text-sm font-semibold text-ink/75">
            {field.label}
            <input required name={field.name} type={field.type} placeholder={field.placeholder} className="field font-normal" />
          </label>
        ))}
        <label className="grid gap-2 text-sm font-semibold text-ink/75">
          {t.contact.message}
          <textarea required name="message" rows={4} placeholder={t.contact.placeholders.message} className="field h-auto resize-none py-3 font-normal" />
        </label>
      </div>
      <button type="submit" className="btn btn-primary mt-7 w-full">{t.contact.send}</button>
    </form>
  );

  return (
    <main className="bg-white">
      <PageHero bg="bg-contact" title={t.contact.title} sub={t.contact.sub} aside={form}>
        <a href={`mailto:${t.contact.email}`} className="text-link mt-10 inline-block break-all text-xl text-white hover:!text-primary">
          {t.contact.email}
        </a>
        <p className="mt-3 text-sm text-white/60">{t.contact.note}</p>
        <dl className="mt-10 grid max-w-md grid-cols-2 border-t border-white/25 pt-6 text-white">
          <div>
            <dt className="text-sm text-white/65">{t.contact.response}</dt>
            <dd className="display-type mt-1 text-3xl">24 h</dd>
          </div>
          <div className="border-l border-white/25 pl-6">
            <dt className="text-sm text-white/65">{t.contact.languages}</dt>
            <dd className="mt-2 text-lg font-semibold">{t.courses.items.en}, {t.courses.items.es.toLowerCase()}</dd>
          </div>
        </dl>
      </PageHero>

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <SectionTitle title={t.contact.next} />
          <div className="border-l-4 border-primary pl-6">
            <p className="display-type text-3xl text-ink">{t.pricing.price}</p>
            <p className="mt-1 text-ink/60">{t.pricing.unit}</p>
            <Link href="/enroll" className="text-link mt-4 inline-block text-secondary">{t.nav.enroll}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
