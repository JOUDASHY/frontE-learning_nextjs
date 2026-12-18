import { ReactNode } from "react";

type Props = {
  title: ReactNode;
  sub?: ReactNode;
  actions?: ReactNode;
  /** Classe du fond photo plein écran 4K (ex. "bg-courses"), définie dans globals.css. */
  bg: string;
  /** Contenu affiché à droite (bulles, formulaire, carte de prix...). */
  aside?: ReactNode;
  children?: ReactNode;
};

export default function PageHero({ title, sub, actions, bg, aside, children }: Props) {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
      {/* Photo plein écran + voile uni (pas de dégradé) */}
      <div aria-hidden="true" className={`hero-bg absolute inset-0 -z-20 ${bg}`} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/60" />

      <div className="mx-auto grid w-full max-w-7xl items-end gap-12 px-5 pb-16 pt-36 sm:px-8 md:pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-12">
        <div className="page-enter max-w-2xl">
          <h1 className="display-type text-[2.8rem] leading-[1.02] text-white sm:text-6xl lg:text-[4.75rem]">{title}</h1>
          {sub && <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">{sub}</p>}
          {actions && <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">{actions}</div>}
          {children}
        </div>
        {aside && <div className="page-enter relative text-ink lg:justify-self-end">{aside}</div>}
      </div>
    </section>
  );
}

/** Bandeau photo plein écran (effet parallaxe sur ordinateur). */
export function ImageBand({ bg, children }: { bg: string; children: ReactNode }) {
  return (
    <section className={`parallax relative isolate flex min-h-[80svh] items-center overflow-hidden text-white ${bg}`}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/50" />
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}

/** Titre de section standard : titre serif + texte d'introduction, aligné à gauche. */
export function SectionTitle({ title, sub, className = "" }: { title: ReactNode; sub?: ReactNode; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className="display-type text-4xl leading-[1.05] text-ink sm:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-lg leading-8 text-ink/65">{sub}</p>}
    </div>
  );
}
