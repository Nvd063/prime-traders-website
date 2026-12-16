import type { Metadata, Viewport } from "next";

import {
  Manrope,
  Cormorant_Garamond,
} from "next/font/google";

import { Toaster } from "sonner";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

import { seoConfig } from "@/data/seo";

import "@/components/layout/header.css";
import "./globals.css";

/* ========================================
   OPTIMIZED FONTS
======================================== */

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

/* ========================================
   GLOBAL SEO METADATA
======================================== */

export const metadata: Metadata = {
  metadataBase: new URL(seoConfig.siteUrl),

  title: {
    default:
      "Tissue Paper Supplier in Lahore, Pakistan | Prime Traders",

    template: "%s | Prime Traders",
  },

  description: seoConfig.description,

  applicationName: seoConfig.name,

  authors: [
    {
      name: seoConfig.name,
      url: seoConfig.siteUrl,
    },
  ],

  creator: seoConfig.name,

  publisher: seoConfig.name,

  category: "Wholesale Tissue Supply and Packaging",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,

      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",

    locale: "en_PK",

    siteName: seoConfig.name,

    title:
      "Wholesale Tissue Supplier & Custom Packaging | Prime Traders",

    description: seoConfig.description,
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Prime Traders | Wholesale Tissue & Custom Packaging",

    description: seoConfig.description,
  },
};

/* ========================================
   RESPONSIVE VIEWPORT
======================================== */

export const viewport: Viewport = {
  width: "device-width",

  initialScale: 1,

  themeColor: "#093B2D",

  colorScheme: "light",
};

/* ========================================
   ROOT LAYOUT
======================================== */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PK">
      <body
        className={`${manrope.variable} ${cormorant.variable} antialiased`}
      >
        <Header />

        {children}

        <Footer />

        <Toaster
          position="bottom-right"
          richColors
          closeButton
        />

        <WhatsAppButton />
      </body>
    </html>
  );
}