import type { Metadata } from "next";
import "./original.css";
import "./globals.css";
import { generateSEO } from "@/lib/seo";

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;700&text=ABDEGILNTV%20&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-[var(--brand-dark)] text-white preloader-complete">
        {children}
      </body>
    </html>
  );
}
