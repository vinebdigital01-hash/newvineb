import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./original.css";
import "./globals.css";
import MobileBottomNav from "@/components/MobileBottomNav";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookingModalProvider } from "@/components/BookingModalContext";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnalyticsScripts from "@/components/AnalyticsScripts";
import { AgencyStructuredData } from "@/components/StructuredData";
import { generateSEO } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = generateSEO({
  title: "Vine B Digital | Web Development, UI/UX, SEO & Growth Agency in Delhi NCR",
  description:
    "Delhi NCR & Ghaziabad performance digital agency specializing in Next.js web development, Headless Shopify, Google Business Profile (Local SEO), Meta & Google Ads, and high-converting sales funnels.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased bg-[var(--background)] text-[var(--foreground)] preloader-complete`}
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
          <MobileBottomNav />
        </BookingModalProvider>
      </body>
    </html>
  );
}
