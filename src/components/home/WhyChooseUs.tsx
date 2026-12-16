import Link from "next/link";

import {
  ShieldCheck,
  Fingerprint,
  PackageCheck,
  Handshake,
} from "lucide-react";

import "./why-choose-us.css";

const features = [
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description: "Rose Petal and TUX tissues.",
  },
  {
    icon: Fingerprint,
    title: "Custom Branding",
    description: "Custom printed tissue boxes.",
  },
  {
    icon: PackageCheck,
    title: "Bulk Supply",
    description: "Wholesale business orders.",
  },
  {
    icon: Handshake,
    title: "Reliable Service",
    description: "Supply across Pakistan.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="pt-why"
      aria-labelledby="why-heading"
    >
      <div className="pt-why-container">
        <div className="pt-why-heading">
          <span className="pt-why-eyebrow">
            <i />
            THE PRIME ADVANTAGE
            <i />
          </span>

          <h2 id="why-heading">
            More Than <em>A Supplier.</em>
          </h2>

          <p>
            Based in Lahore, supplying businesses nationwide.
          </p>
        </div>

        <div className="pt-why-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <div className="pt-why-item" key={title}>
              <div className="pt-why-icon">
                <Icon
                  size={32}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </div>

              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <nav className="pt-why-links" aria-label="Wholesale supply information">
          <Link href="/service-areas">View Service Areas</Link>
          <Link href="/contact?type=quotation">Request a Wholesale Quote</Link>
        </nav>
      </div>
    </section>
  );
}