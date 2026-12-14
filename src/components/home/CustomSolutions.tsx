import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  PackageCheck,
  Fingerprint,
  Layers3,
  Building2,
} from "lucide-react";

import "./custom-solutions.css";

const solutions = [
  {
    icon: Fingerprint,
    title: "Your Brand Identity",
    description: "Customized packaging featuring your brand.",
  },
  {
    icon: PackageCheck,
    title: "Tailored Packaging",
    description: "Tissue boxes and packaging tailored to your needs.",
  },
  {
    icon: Layers3,
    title: "Bulk Supply",
    description: "Tissue products for commercial requirements.",
  },
  {
    icon: Building2,
    title: "Business Solutions",
    description: "Serving restaurants, hotels and corporate businesses.",
  },
];

export default function CustomSolutions() {
  return (
    <section
      className="pt-custom"
      aria-labelledby="custom-heading"
    >
      <div className="pt-custom-container">

        {/* Visual Side */}
        <div className="pt-custom-visual">
          <div className="pt-custom-image-wrap">
            <Image
              src="/images/custom-solutions/custom-packaging.webp"
              alt="Customized tissue boxes and branded packaging solutions"
              fill
              quality={90}
              sizes="(max-width: 767px) 100vw, 50vw"
              className="pt-custom-image"
            />
          </div>

          <div className="pt-custom-frame" />

          <div className="pt-custom-stamp">
            <span>DESIGNED FOR</span>
            <strong>Your Brand.</strong>
            <span>MADE FOR BUSINESS</span>
          </div>
        </div>

        {/* Content Side */}
        <div className="pt-custom-content">
          <span className="pt-custom-eyebrow">
            <i />
            CUSTOMIZED SOLUTIONS
          </span>

          <h2 id="custom-heading">
            Your Brand.
            <em>Our Craftsmanship.</em>
          </h2>

          <p className="pt-custom-description">
            Turn everyday essentials into a memorable brand
            experience. Prime Traders provides customized
            tissue products and packaging solutions tailored
            to your business identity and requirements.
          </p>

          <div className="pt-custom-features">
            {solutions.map((solution) => {
              const Icon = solution.icon;

              return (
                <div
                  key={solution.title}
                  className="pt-custom-feature"
                >
                  <div className="pt-custom-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3>{solution.title}</h3>
                    <p>{solution.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-custom-actions">
            <Link
              href="/custom-solutions"
              className="pt-custom-primary"
            >
              Explore Custom Solutions
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/contact?type=quotation"
              className="pt-custom-secondary"
            >
              Request a Quote
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}