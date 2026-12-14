"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function SiteFooter() {
  const { t } = useLang();

  return (
    <footer className="border-t border-ink/10 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 py-7 text-sm text-ink/55 md:flex-row md:items-center">
        <Link href="/" className="font-bold text-ink">
          Lingua<span className="text-primary-dark">Hub</span>
          <span className="ml-2 font-normal text-ink/55">{t.footer.desc}</span>
        </Link>
        <p>© {new Date().getFullYear()} LinguaHub. {t.footer.rights}</p>
      </div>
    </footer>
  );
}