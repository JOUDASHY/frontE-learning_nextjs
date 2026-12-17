"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function SiteFooter() {
  const { t } = useLang();

  return (
    <footer className="border-t border-ink/10 bg-white px-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 py-8 text-sm text-ink/60 md:flex-row md:items-center">
        <Link href="/" className="group">
          <span className="text-lg font-extrabold tracking-tight text-ink">Polygloth<span className="text-primary"> Fluency Academy</span></span>
          <span className="mt-1 block text-sm font-normal text-ink/55">{t.footer.desc}</span>
        </Link>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="flex items-center gap-6">
            <Link href="/contact" className="transition hover:text-secondary">{t.nav.contact}</Link>
            <p>© {new Date().getFullYear()} Polygloth Fluency Academy. {t.footer.rights}</p>
          </div>
          <p className="text-xs text-ink/50">
            Développé par{" "}
            <a
              href="http://portfolio-nilsen.unityfianar.site/"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-secondary transition hover:text-primary-dark"
            >
              Nilsen
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
