import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Backlink from "@/components/Backlinks/page";
import FloatingContactButtons from "@/components/common/FloatingContactButtons";

export const metadata: Metadata = {
  metadataBase: new URL("https://thecoworks.com"),
  title: "The Coworks - Office Space, Coworking & Managed Office in India",
  description:
    "Discover premium office spaces, coworking spaces, and managed office solutions in Delhi, Noida, and Gurgaon with The Coworks. Browse updated listings by type, budget, and location. Your workspace, your way.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <body className="font-sans">
        {/* ✅ Google Analytics Script */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-61M9DHZ8TK"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-61M9DHZ8TK');
          `}
        </Script>

        {/* ✅ Google Tag Manager Script */}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PNZM8FMT"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        <Header />
        <main className="min-h-screen bg-white">{children}</main>
        <Footer />
        <Backlink />
        <FloatingContactButtons />
      </body>
    </html>
  );
}
