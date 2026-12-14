import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "LinguaHub – Cours de langues en ligne",
  description: "Plateforme de cours de langues en ligne avec des professeurs natifs.",
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-[#fbfaf5] text-ink antialiased">
        <LanguageProvider>
          <Navbar />
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
