"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./LanguageProvider";
import { LANGS } from "@/lib/i18n";

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 24);
    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/courses", label: t.nav.courses },
    { href: "/schedule", label: t.nav.schedule },
    { href: "/pricing", label: t.nav.pricing },
    { href: "/enroll", label: t.nav.enroll },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-white/10 bg-secondary shadow-[0_10px_35px_rgba(16,76,65,0.18)]" : "border-transparent bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className={`flex items-center gap-2 text-xl font-extrabold transition-colors ${scrolled ? "text-white" : "text-white"}`}>
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
            <Image src="/logo.jpg" alt="LinguaHub" fill sizes="44px" priority className="object-contain p-0.5" />
          </span>
          Lingua<span className="text-primary">Hub</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 ${l.href === "/enroll" ? "ml-2 bg-primary text-ink shadow-[0_8px_24px_rgba(228,197,66,0.18)] hover:-translate-y-0.5 hover:bg-white" : pathname === l.href ? "bg-white/15 text-primary" : scrolled ? "text-white/80 hover:bg-white/10 hover:text-white" : "text-white/85 hover:bg-white/10 hover:text-white"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1 lg:flex" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLang(l.code)}
              title={l.label}
              aria-label={l.label}
              aria-pressed={lang === l.code}
              className={`flex h-9 items-center gap-1.5 rounded-full border px-2 transition ${lang === l.code ? "border-primary bg-white/15" : scrolled ? "border-white/10 hover:border-white/30" : "border-white/25 bg-ink/25 backdrop-blur hover:border-white/50"}`}
            >
              <img src={`https://flagcdn.com/w40/${l.code === "en" ? "gb" : l.code}.png`} alt="" width={18} height={12} className="h-3 w-[18px] object-cover" />
              <span className="text-[11px] font-bold uppercase text-white">{l.code}</span>
            </button>
          ))}
        </div>

        <button onClick={() => setOpen(!open)} className={`flex h-10 w-10 items-center justify-center rounded-full border transition lg:hidden ${scrolled ? "border-white/20 bg-white/10 text-white" : "border-white/30 bg-ink/25 text-white backdrop-blur"}`} aria-label="Menu" aria-expanded={open}>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="space-y-1 border-t border-white/10 bg-secondary px-5 py-4 shadow-[0_16px_35px_rgba(16,76,65,0.22)] lg:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={pathname === l.href ? "page" : undefined} className={`block rounded-lg px-3 py-2.5 font-semibold ${pathname === l.href ? "bg-white/15 text-primary" : "text-white/85 hover:bg-white/10 hover:text-white"}`}>
              {l.label}
            </Link>
          ))}
          <div className="flex gap-2 pt-2">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                aria-pressed={lang === l.code}
                className={`flex h-9 items-center gap-2 rounded-full border px-3 text-sm font-bold ${lang === l.code ? "border-primary bg-primary text-ink" : "border-white/20 bg-white/10 text-white"}`}
              >
                <img src={`https://flagcdn.com/w40/${l.code === "en" ? "gb" : l.code}.png`} alt="" width={20} height={13} className="h-[13px] w-5 object-cover" />
                {l.code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
