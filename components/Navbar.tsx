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
  const [languageOpen, setLanguageOpen] = useState(false);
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
    setLanguageOpen(false);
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
    <header className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-ink/10 bg-white/95 shadow-[0_10px_35px_rgba(23,35,31,0.08)] backdrop-blur-md" : "border-white/20 bg-white/10 backdrop-blur-sm"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className={`flex items-center gap-3 text-xl font-extrabold tracking-tight transition-colors ${scrolled ? "text-ink" : "text-white"}`}>
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-black/5">
            <Image src="/logo.jpg" alt="Polygloth Fluency Academy" fill sizes="44px" priority className="object-contain p-0.5" />
          </span>
          <span>Polygloth<span className="text-primary"> Fluency</span></span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${l.href === "/enroll" ? "ml-2 bg-primary text-white shadow-[0_10px_28px_rgba(184,145,31,0.22)] hover:-translate-y-0.5 hover:bg-secondary" : pathname === l.href ? (scrolled ? "bg-secondary/10 text-secondary" : "bg-white/15 text-white") : (scrolled ? "text-ink/70 hover:bg-ink/5 hover:text-ink" : "text-white/90 hover:bg-white/10 hover:text-white")}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="relative hidden lg:block">
          <button
            type="button"
            onClick={() => setLanguageOpen((current) => !current)}
            aria-label="Language"
            aria-haspopup="listbox"
            aria-expanded={languageOpen}
            className={`flex h-11 min-w-40 items-center gap-2.5 rounded-xl border px-3.5 text-sm font-semibold shadow-sm transition ${scrolled ? "border-ink/10 bg-white text-ink hover:bg-surface-alt" : "border-white/30 bg-white/10 text-white hover:bg-white/20"}`}
          >
            <img src={`https://flagcdn.com/w40/${lang === "en" ? "gb" : lang}.png`} alt="" width={20} height={13} className="h-[13px] w-5 rounded-[2px] object-cover" />
            <span className="flex-1 text-left">{LANGS.find((l) => l.code === lang)?.label}</span>
            <span aria-hidden="true" className={`text-xs opacity-60 transition-transform ${languageOpen ? "rotate-180" : ""}`}>v</span>
          </button>

          {languageOpen && (
            <div role="listbox" aria-label="Language" className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-ink/10 bg-white p-1.5 shadow-[0_18px_45px_rgba(23,35,31,0.16)]">
              <p className="px-2.5 pb-1 pt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">Language</p>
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
                  className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left text-sm font-semibold transition ${lang === l.code ? "bg-secondary text-white" : "text-ink/75 hover:bg-surface-alt hover:text-ink"}`}
                >
                  <img src={`https://flagcdn.com/w40/${l.code === "en" ? "gb" : l.code}.png`} alt="" width={24} height={16} className="h-4 w-6 rounded-[2px] object-cover shadow-sm" />
                  <span className="flex-1">{l.label}</span>
                  {lang === l.code && <span aria-hidden="true" className="text-xs">●</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        <button onClick={() => setOpen(!open)} className={`flex h-10 w-10 items-center justify-center rounded-xl border transition lg:hidden ${scrolled ? "border-ink/10 bg-white text-ink" : "border-white/30 bg-white/10 text-white"}`} aria-label="Menu" aria-expanded={open}>
          <span aria-hidden="true" className="text-lg leading-none">{open ? "×" : "≡"}</span>
        </button>
      </div>

      {open && (
        <div className="space-y-1 border-t border-ink/10 bg-white px-5 py-4 shadow-[0_16px_35px_rgba(23,35,31,0.1)] lg:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={pathname === l.href ? "page" : undefined} className={`block rounded-xl px-3 py-2.5 font-semibold ${pathname === l.href ? "bg-secondary/10 text-secondary" : "text-ink/75 hover:bg-surface-alt hover:text-ink"}`}>
              {l.label}
            </Link>
          ))}
          <div className="grid grid-cols-3 gap-2 pt-3">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                aria-pressed={lang === l.code}
                className={`flex h-11 items-center justify-center gap-2 rounded-lg border px-2 text-sm font-bold transition ${lang === l.code ? "border-secondary bg-secondary text-white" : "border-ink/10 bg-surface-alt text-ink/75 hover:bg-secondary/10"}`}
              >
                <img src={`https://flagcdn.com/w40/${l.code === "en" ? "gb" : l.code}.png`} alt="" width={20} height={13} className="h-[13px] w-5 rounded-[2px] object-cover" />
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
