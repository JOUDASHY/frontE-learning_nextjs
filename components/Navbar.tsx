"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./LanguageProvider";
import { LANGS } from "@/lib/i18n";

const flagOf = (code: string) => (code === "en" ? "gb" : code);

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 24);
    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  useEffect(() => {
    setOpen(false);
    setLanguageOpen(false);
  }, [pathname]);

  // Ferme le menu des langues au clic extérieur ou avec Échap.
  useEffect(() => {
    if (!languageOpen) return;
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLanguageOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLanguageOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [languageOpen]);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/courses", label: t.nav.courses },
    { href: "/schedule", label: t.nav.schedule },
    { href: "/pricing", label: t.nav.pricing },
    { href: "/contact", label: t.nav.contact },
  ];

  const solid = scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? "bg-white/95 shadow-soft backdrop-blur-md" : "bg-transparent"}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-all duration-300 sm:px-8 lg:px-12 ${solid ? "h-[4.5rem]" : "h-24"}`}>
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-ink/5">
            <Image src="/logo.jpg" alt="Polygloth Fluency Academy" fill sizes="44px" priority className="object-contain p-0.5" />
          </span>
          <span className={`text-lg font-extrabold leading-none tracking-tight transition-colors ${solid ? "text-ink" : "text-white"}`}>
            Polygloth<span className={solid ? "text-secondary" : "text-primary"}> Fluency</span>
            <span className={`mt-1 block text-[10px] font-bold uppercase tracking-[0.3em] ${solid ? "text-primary-dark" : "text-white/75"}`}>Academy</span>
          </span>
        </Link>

        {/* Liens (ordinateur) */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap px-3 py-2 text-[15px] font-semibold transition-colors xl:px-4 ${
                  solid ? (active ? "text-secondary" : "text-ink/70 hover:text-secondary") : active ? "text-white" : "text-white/75 hover:text-white"
                }`}
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-primary transition-all duration-300 ${active ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Actions (ordinateur) */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLanguageOpen((v) => !v)}
              aria-label="Language"
              aria-haspopup="listbox"
              aria-expanded={languageOpen}
              className={`flex h-11 items-center gap-2 rounded-full px-3.5 text-sm font-bold uppercase transition ${
                solid ? "border border-ink/10 bg-white text-ink hover:border-secondary/40" : "border border-white/35 bg-white/10 text-white backdrop-blur hover:bg-white/20"
              }`}
            >
              <img src={`https://flagcdn.com/w40/${flagOf(lang)}.png`} alt="" width={20} height={14} className="h-3.5 w-5 rounded-[2px] object-cover" />
              {lang}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={`opacity-60 transition-transform ${languageOpen ? "rotate-180" : ""}`}>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {languageOpen && (
              <div role="listbox" aria-label="Language" className="absolute right-0 mt-3 w-48 overflow-hidden rounded-lg border border-ink/5 bg-white p-1.5 shadow-lift">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    role="option"
                    aria-selected={lang === l.code}
                    onClick={() => {
                      setLang(l.code);
                      setLanguageOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-semibold transition ${lang === l.code ? "bg-secondary-light text-secondary-dark" : "text-ink/75 hover:bg-surface-alt hover:text-ink"}`}
                  >
                    <img src={`https://flagcdn.com/w40/${flagOf(l.code)}.png`} alt="" width={24} height={16} className="h-4 w-6 rounded-[2px] object-cover shadow-sm" />
                    <span className="flex-1">{l.label}</span>
                    {lang === l.code && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-secondary" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link href="/enroll" aria-current={pathname === "/enroll" ? "page" : undefined} className="btn btn-primary !px-5 !py-3">
            {t.nav.enroll}
          </Link>
        </div>

        {/* Bouton menu (mobile) */}
        <button
          onClick={() => setOpen(!open)}
          className={`flex h-11 w-11 items-center justify-center rounded-full transition lg:hidden ${solid ? "bg-secondary-light text-secondary" : "border border-white/35 bg-white/10 text-white backdrop-blur"}`}
          aria-label="Menu"
          aria-expanded={open}
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
          </svg>
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-ink/5 bg-white px-5 pb-6 pt-3 lg:hidden">
          <nav aria-label="Navigation mobile" className="grid gap-1">
            {[...links, { href: "/enroll", label: t.nav.enroll }].map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-lg px-4 py-3.5 text-base font-semibold ${active ? "bg-secondary-light text-secondary-dark" : "text-ink/80 hover:bg-surface-alt"}`}
                >
                  {l.label}
                  {active && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-ink/5 pt-4">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                aria-pressed={lang === l.code}
                className={`flex h-11 items-center justify-center gap-2 rounded-full border text-sm font-bold uppercase transition ${lang === l.code ? "border-secondary bg-secondary text-white" : "border-ink/10 text-ink/75 hover:bg-secondary-light"}`}
              >
                <img src={`https://flagcdn.com/w40/${flagOf(l.code)}.png`} alt="" width={20} height={14} className="h-3.5 w-5 rounded-[2px] object-cover" />
                {l.code}
              </button>
            ))}
          </div>
          <Link href="/enroll" className="btn btn-primary mt-4 w-full">{t.hero.cta1}</Link>
        </div>
      )}
    </header>
  );
}
