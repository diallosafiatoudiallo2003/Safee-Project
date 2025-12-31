import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import RootNavbar from "@/components/layout/Navbar";
import ChatBot from "@/components/layout/ChatBot";
import AuthGuard from "@/components/auth/AuthGuard";
import QuickExit from "@/components/ui/QuickExit";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { LanguageProvider } from "@/i18n/LanguageContext";
import LanguageSync from "@/i18n/LanguageSync";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SAFEE - Système d’Appui Féminin et d’Écoute Électronique",
  description: "Plateforme sécurisée de lutte contre les VBG à Labé. Signalement anonyme, écoute et orientation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={inter.className}>
        <LanguageProvider>
          <LanguageSync />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-teal-600 focus:text-white focus:rounded-lg focus:font-bold"
          >
            Aller au contenu principal
          </a>
          <AuthGuard>
            <main id="main-content" className="outline-none">
              {children}
            </main>
          </AuthGuard>
          <ChatBot />
          <QuickExit />
          <ScrollToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
