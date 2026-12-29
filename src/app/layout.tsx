import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans, Unbounded } from "next/font/google";
import "./original.css";
import "./globals.css";
import { generateSEO } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-code",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-unbounded",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  ...generateSEO({
    title: "Vine B Digital | Website Development & SEO Agency Delhi NCR",
    description:
      "Websites ₹14,999, Shopify ₹24,999, Custom CRM ₹25,000, Web Apps ₹45,000+ & SEO ₹9,999/mo. Test 15 live demos. Ghaziabad HQ, 100% ownership.",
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
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${unbounded.variable}`}
    >
      <body className="font-sans antialiased bg-[var(--brand-dark)] text-white preloader-complete">
        {children}
      </body>
    </html>
  );
}
