import type { Metadata, Viewport } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import { Toaster } from "sonner";
import Header from "@/components/layout/Header";
import "@/components/layout/header.css";
import Footer from "@/components/layout/Footer";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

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

export const metadata: Metadata = {
  title: {
    default: "Prime Traders | Premium Tissue & Packaging Solutions",
    template: "%s | Prime Traders",
  },

  description:
    "Prime Traders supplies premium tissue products, Rose Petal and TUX tissues, customized tissue boxes, branded napkins and professional packaging solutions for businesses in Pakistan.",

  keywords: [
    "Prime Traders",
    "Tissue Supplier Pakistan",
    "Rose Petal Tissues",
    "TUX Tissues",
    "Customized Tissue Boxes",
    "Branded Napkins",
    "Wholesale Tissue Supplier",
    "Paper Cups",
    "Packaging Solutions",
  ],

  applicationName: "Prime Traders",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Prime Traders | Premium Quality, Everyday Comfort",
    description:
      "Premium tissue products and customized packaging solutions for your business.",
    siteName: "Prime Traders",
    locale: "en_PK",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#093B2D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${cormorant.variable} antialiased`}>
        <Header />

        {children}

        <Footer />

        <Toaster position="bottom-right" richColors closeButton />
        <WhatsAppButton />
      </body>
    </html>
  );
}
