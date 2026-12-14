import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./original.css";
import "./globals.css";
import MobileBottomNav from "@/components/MobileBottomNav";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookingModalProvider } from "@/components/BookingModalContext";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnalyticsScripts from "@/components/AnalyticsScripts";
import ConsentBanner from "@/components/ConsentBanner";
import { AgencyStructuredData } from "@/components/StructuredData";
import { generateSEO } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  ...generateSEO({
    title: "Vine B Digital | Website Development & SEO Agency Delhi NCR",
    description:
      "Delhi NCR & Ghaziabad full-service digital agency specializing in Custom Website Development, Shopify & E-Commerce Stores, Local SEO & Google Business Profile, Meta & Google Ads, and Marketplace Growth.",
    path: "/",
  }),
  other: {
    "p:domain_verify": "591c2599e11c27ec940b0275924ccc74",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[var(--brand-dark)] text-white preloader-complete`}
      >
        <AgencyStructuredData />
        <AnalyticsScripts />
        <BookingModalProvider>
          <Header />
          <SmoothScroll>
            <main className="main-wrappers relative content-visible" id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </SmoothScroll>
          <WhatsAppButton />
          <ConsentBanner />
          <MobileBottomNav />
        </BookingModalProvider>
      </body>
    </html>
  );
}
