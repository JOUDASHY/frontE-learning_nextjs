import Image from "next/image";

type Props = {
  /** "light" : texte blanc (sur photo ou fond foncé) ; "dark" : texte foncé (sur fond clair). */
  tone?: "light" | "dark";
  size?: "md" | "lg";
  priority?: boolean;
};

/** Logo + nom de l'école, identique dans le menu et le pied de page. */
export default function Logo({ tone = "dark", size = "md", priority = false }: Props) {
  const box = size === "lg" ? "h-20 w-20" : "h-14 w-14";
  const px = size === "lg" ? "80px" : "56px";
  const light = tone === "light";

  return (
    <span className="flex items-center gap-3.5">
      <span className={`relative shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-ink/10 transition-all duration-300 ${box}`}>
        <Image src="/logo.jpg" alt="Polygloth Fluency Academy" fill sizes={px} priority={priority} className="object-contain p-1" />
      </span>
      <span className={`font-extrabold leading-none tracking-tight transition-colors ${size === "lg" ? "text-2xl" : "text-xl"} ${light ? "text-white" : "text-ink"}`}>
        Polygloth<span className={light ? "text-primary" : "text-secondary"}> Fluency</span>
        <span className={`mt-1.5 block text-[11px] font-bold uppercase tracking-[0.3em] ${light ? "text-white/75" : "text-primary-dark"}`}>Academy</span>
      </span>
    </span>
  );
}
