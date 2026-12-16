import Link from "next/link";

import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

import "@/components/legal/legal.css";

export const metadata = createMetadata({
  title: "Terms and Conditions",
  description:
    "Read the terms governing Prime Traders' wholesale tissue supply, business quotations, customized tissue packaging and commercial orders in Pakistan.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditions() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "Terms and Conditions",
            path: "/terms-and-conditions",
          },
        ]}
      />

      <main className="pt-legal">
        <section className="pt-legal-hero">
          <div className="pt-legal-container">
            <nav aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span> / Terms and Conditions</span>
            </nav>

            <span className="pt-legal-eyebrow">
              LEGAL INFORMATION
            </span>

            <h1>Terms &amp; Conditions</h1>

            <p>
              Information regarding our business services
              and wholesale orders.
            </p>
          </div>
        </section>

        <section className="pt-legal-body">
          <div className="pt-legal-container pt-legal-document">

            <p className="pt-legal-date">
              Last updated: December 16, 2026
            </p>

            <section>
              <h2>1. General Terms</h2>

              <p>
                These terms govern the use of the Prime Traders
                website and inquiries regarding our wholesale
                tissue products and customized packaging
                services.
              </p>

              <p>
                Prime Traders operates as a wholesale tissue
                supplier and distributor based in Lahore,
                serving businesses across Pakistan.
              </p>
            </section>

            <section>
              <h2>2. Products and Availability</h2>

              <p>
                Our product catalogue includes Rose Petal,
                TUX and related tissue products. Product
                availability, packaging, specifications
                and quantities are subject to confirmation
                at the time of inquiry.
              </p>

              <p>
                Product images are provided for reference.
                Actual packaging may vary due to manufacturer
                updates or available product variations.
              </p>
            </section>

            <section>
              <h2>3. Wholesale Pricing and Quotations</h2>

              <ul>
                <li>Products are supplied on a wholesale basis.</li>
                <li>Pricing is provided through business quotations.</li>
                <li>Order quantities are subject to mutual agreement.</li>
                <li>Quotations may depend on product availability,
                    quantities, customization and delivery requirements.</li>
              </ul>

              <p>
                A website inquiry does not automatically
                constitute a confirmed order or binding
                purchase agreement.
              </p>
            </section>

            <section>
              <h2>4. Order Confirmation and Payment</h2>

              <p>
                Orders are confirmed through direct
                communication with our team. Payment terms,
                applicable charges, quantities and delivery
                arrangements will be communicated and agreed
                upon before order confirmation.
              </p>
            </section>

            <section>
              <h2>5. Customized Tissue Packaging</h2>

              <p>
                Customers requesting customized tissue boxes,
                branded napkins or personalized packaging
                are responsible for providing accurate design
                requirements and authorized branding materials.
              </p>

              <p>
                Design specifications, artwork approval,
                production quantities, pricing and estimated
                completion times should be agreed upon before
                production begins.
              </p>
            </section>

            <section>
              <h2>6. Delivery and Service Areas</h2>

              <p>
                Prime Traders accepts business inquiries from
                Lahore and other cities across Pakistan.
                Delivery availability, charges and estimated
                timelines depend on the order requirements
                and agreed delivery arrangements.
              </p>

              <Link href="/service-areas">
                Explore Our Service Areas
              </Link>
            </section>

            <section>
              <h2>7. Returns, Replacements and Cancellations</h2>

              <p>
                Return, replacement and cancellation
                arrangements depend on the nature of the
                products and the terms agreed upon when
                confirming an order.
              </p>

              <p>
                Customized products may require separate
                cancellation and return conditions because
                they are produced according to specific
                customer requirements.
              </p>

              <p>
                Customers should contact our team regarding
                damaged, incorrect or incomplete orders.
                Applicable statutory rights remain unaffected.
              </p>
            </section>

            <section>
              <h2>8. Intellectual Property</h2>

              <p>
                Prime Traders branding and original website
                materials may not be reproduced without
                appropriate authorization.
              </p>

              <p>
                Third-party trademarks, product names and
                logos, including Rose Petal and TUX, belong
                to their respective owners.
              </p>
            </section>

            <section>
              <h2>9. Website Information</h2>

              <p>
                We aim to provide accurate and relevant
                product and business information. However,
                website content may be updated or corrected
                without prior notice.
              </p>

              <p>
                Customers should confirm important product
                specifications, pricing and order details
                directly with our team before purchasing.
              </p>
            </section>

            <section>
              <h2>10. Applicable Law</h2>

              <p>
                These terms are subject to applicable laws
                of Pakistan. Nothing in these terms excludes
                rights or obligations that cannot lawfully
                be excluded.
              </p>
            </section>

            <section>
              <h2>11. Updates to These Terms</h2>

              <p>
                Prime Traders may update these terms to
                reflect changes in its business operations
                or applicable legal requirements. Existing
                confirmed orders remain subject to their
                agreed terms and applicable law.
              </p>
            </section>

            <section className="pt-legal-contact">
              <h2>12. Contact Information</h2>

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