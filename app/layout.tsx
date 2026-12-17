import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "Polygloth Fluency Academy - Online Language Courses",
  description: "Online English and Spanish courses with native teachers.",
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-white text-ink antialiased">
        <LanguageProvider>
          <Navbar />
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
