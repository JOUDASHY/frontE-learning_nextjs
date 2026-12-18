"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function SiteFooter() {
  const { t } = useLang();
  const links = [
    { href: "/courses", label: t.nav.courses },
    { href: "/schedule", label: t.nav.schedule },
    { href: "/pricing", label: t.nav.pricing },
    { href: "/enroll", label: t.nav.enroll },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-ink px-5 text-white sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg bg-white">
              <Image src="/logo.jpg" alt="" fill sizes="48px" className="object-contain p-1" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">Polygloth<span className="text-primary"> Fluency Academy</span></span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">{t.footer.desc}</p>
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold text-primary">Menu</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-white/75">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition hover:text-primary">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-semibold text-primary">{t.contact.languages}</p>
          <ul className="mt-4 grid gap-3 text-sm text-white/75">
            {[{ f: "gb", l: t.courses.items.en }, { f: "es", l: t.courses.items.es }].map((x) => (
              <li key={x.f} className="flex items-center gap-2.5">
                <img src={`https://flagcdn.com/w40/${x.f}.png`} alt="" width={20} height={14} className="h-3.5 w-5 object-cover" />
                {x.l}
              </li>
            ))}
          </ul>
          <Link href="/enroll" className="btn btn-primary mt-7 !px-5 !py-3 hover:!bg-white hover:!text-ink">{t.hero.cta1}</Link>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/55 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Polygloth Fluency Academy. {t.footer.rights}</p>
        <p>
          Développé par{" "}
          <a href="http://portfolio-nilsen.unityfianar.site/" target="_blank" rel="noreferrer" className="font-bold text-primary transition hover:text-white">
            Nilsen
          </a>
        </p>
      </div>
    </footer>
  );
}
