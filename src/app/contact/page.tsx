import type { Metadata } from "next";

import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us & Request a Quote | Prime Traders",

  description:
    "Contact Prime Traders for Rose Petal and TUX tissue products, wholesale tissue supply, customized tissue boxes and business packaging solutions in Pakistan.",

  openGraph: {
    title: "Contact Prime Traders",
    description:
      "Request a quotation for tissue products, bulk orders and customized packaging.",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactRoute() {
  return <ContactPage />;
}