import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteLoader } from "@/components/site-loader";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "S.V. Academy Nagpur | Financial Market Education & Stock Market Training",
    template: "%s | S.V. Academy Nagpur",
  },
  description: site.description,
  applicationName: "S.V. Academy",
  authors: [{ name: site.founder }],
  keywords: [
    "S.V. Academy Nagpur",
    "Stock Market Classes in Nagpur",
    "Stock Market Training Institute Nagpur",
    "Trading Academy Nagpur",
    "Share Market Courses Nagpur",
    "Technical Analysis Course",
    "Futures and Options Training",
    "Forex Education",
    "Commodity Market Education",
    "CA Dheeraj Rawlani",
    "Financial Market Education",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "S.V. Academy",
    title: "S.V. Academy Nagpur | Financial Market Education",
    description: site.description,
    url: site.url,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "S.V. Academy — Financial Market Education in Nagpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "S.V. Academy Nagpur | Financial Market Education",
    description: site.description,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0B1C15",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-ink font-sans text-body antialiased">
        <a
          href="#main-content"
          className="fixed left-4 top-3 z-[110] -translate-y-24 rounded-full bg-forest-500 px-5 py-2.5 text-sm font-semibold text-heading transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteLoader />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

export const dynamic = "force-dynamic";