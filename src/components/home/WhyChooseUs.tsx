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
    description: "Quality in every detail.",
  },
  {
    icon: Fingerprint,
    title: "Custom Branding",
    description: "Designed for your brand.",
  },
  {
    icon: PackageCheck,
    title: "Bulk Supply",
    description: "Solutions at every scale.",
  },
  {
    icon: Handshake,
    title: "Reliable Service",
    description: "Your business, our priority.",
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
            Your partner in quality and everyday essentials.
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
      </div>
    </section>
  );
}