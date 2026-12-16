import HomePortfolioRow from "./HomePortfolioRow";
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
    title: "Custom Branding",
  },
  {
    icon: PackageCheck,
    title: "Printed Packaging",
  },
  {
    icon: Layers3,
    title: "Bulk Supply",
  },
  {
    icon: Building2,
    title: "Corporate Solutions",
  },
];

export default function CustomSolutions() {
  return (
    <section className="pt-custom" aria-labelledby="custom-heading">
      <div className="pt-custom-container">
        {/* Visual Side */}
        <div className="pt-custom-visual">
          <div className="pt-custom-image-wrap">
            <Image
              src="/images/custom-solutions/banner.webp"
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
            Custom Tissue Boxes.
            <em>Your Brand.</em>
          </h2>

          <p className="pt-custom-description">
            Custom printed tissue boxes and branded packaging for restaurants, hotels and businesses.
          </p>

          <div className="pt-custom-features">
            {solutions.map((solution) => {
              const Icon = solution.icon;

              return (
                <div key={solution.title} className="pt-custom-feature">
                  <div className="pt-custom-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3>{solution.title}</h3>
                    
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-custom-actions">
            <Link href="/custom-solutions" className="pt-custom-primary">
              Explore Custom Packaging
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
      <HomePortfolioRow start={27} end={53} />
    </section>
  );
}
