import Link from "next/link";

import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

import "@/components/legal/legal.css";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Learn how Prime Traders handles business inquiries, contact information and personal data submitted through our website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "Privacy Policy",
            path: "/privacy-policy",
          },
        ]}
      />

      <main className="pt-legal">
        <section className="pt-legal-hero">
          <div className="pt-legal-container">
            <nav aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span> / Privacy Policy</span>
            </nav>

            <span className="pt-legal-eyebrow">
              LEGAL INFORMATION
            </span>

            <h1>Privacy Policy</h1>

            <p>
              How we handle and respect your information.
            </p>
          </div>
        </section>

        <section className="pt-legal-body">
          <div className="pt-legal-container pt-legal-document">

            <p className="pt-legal-date">
              Last updated: December 16, 2026
            </p>

            <section>
              <h2>1. Introduction</h2>
              <p>
                Prime Traders respects your privacy. This
                Privacy Policy explains how information may
                be collected, used and handled when you visit
                our website or contact us regarding tissue
                products and customized packaging solutions.
              </p>
            </section>

            <section>
              <h2>2. Information We Collect</h2>
              <p>
                When you submit a business inquiry or contact
                our team, you may provide information including:
              </p>

              <ul>
                <li>Name and business name.</li>
                <li>Phone number and email address.</li>
                <li>Business and product requirements.</li>
                <li>Order quantities and delivery information.</li>
                <li>Customization and packaging requirements.</li>
              </ul>

              <p>
                Technical information, such as browser type,
                device information and IP address, may also
                be processed by our hosting infrastructure.
              </p>
            </section>

            <section>
              <h2>3. How We Use Your Information</h2>

              <ul>
                <li>Responding to business inquiries.</li>
                <li>Preparing wholesale quotations.</li>
                <li>Coordinating orders and deliveries.</li>
                <li>Discussing customized packaging requirements.</li>
                <li>Providing customer support.</li>
                <li>Maintaining website functionality and security.</li>
              </ul>
            </section>

            <section>
              <h2>4. WhatsApp Communication</h2>

              <p>
                Our website provides WhatsApp links and
                quotation forms that prepare messages using
                the information you enter. When you continue
                to WhatsApp, your interaction is also subject
                to WhatsApp&apos;s own privacy policy.
              </p>

              <p>
                You can review your prepared message before
                sending it to our team.
              </p>
            </section>

            <section>
              <h2>5. Cookies and Third-Party Services</h2>

              <p>
                Our website may use essential browser
                technologies to support functionality.
                Embedded services, including Google Maps,
                may process technical information or use
                cookies according to their own policies.
              </p>

              <p>
                You may manage cookie preferences through
                your browser settings.
              </p>
            </section>

            <section>
              <h2>6. Information Sharing</h2>

              <p>
                We may share relevant information with
                service providers, delivery partners or
                production partners where necessary to
                fulfil business requirements, or where
                disclosure is required by applicable law.
              </p>
            </section>

            <section>
              <h2>7. Data Security and Retention</h2>

              <p>
                We aim to take reasonable measures to protect
                business and personal information. Information
                may be retained as necessary for inquiries,
                order fulfilment, business records and
                applicable legal obligations.
              </p>

              <p>
                No method of electronic transmission or
                storage can be guaranteed completely secure.
              </p>
            </section>

            <section>
              <h2>8. Your Information Choices</h2>

              <p>
                You may contact us to request access to,
                correction of or deletion of information
                you have provided, subject to applicable
                legal and business record requirements.
              </p>
            </section>

            <section>
              <h2>9. Changes to This Policy</h2>

              <p>
                This policy may be updated to reflect changes
                in our website, business operations or
                applicable requirements. Updated versions
                will be published on this page.
              </p>
            </section>

            <section className="pt-legal-contact">
              <h2>10. Contact Us</h2>

              <p>
                For questions regarding this Privacy Policy,
                please contact Prime Traders.
              </p>

              <address>
                <strong>{siteConfig.name}</strong>

                <span>{siteConfig.contact.address}</span>

                <a href={`tel:${siteConfig.contact.phone}`}>
                  {siteConfig.contact.phone}
                </a>

                <a href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </address>

              <Link href="/contact" className="pt-legal-button">
                Contact Our Team
              </Link>
            </section>

          </div>
        </section>
      </main>
    </>
  );
}