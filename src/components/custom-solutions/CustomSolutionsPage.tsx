import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronRight,
  Package,
  Palette,
  Boxes,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

import "./custom-solutions.css";

const WHATSAPP_NUMBER = "923235052515";

function getInquiryUrl(service: string) {
  const message = [
    "Assalam-o-Alaikum Prime Traders,",
    "",
    "I am interested in your custom tissue solutions.",
    "",
    `Required Service: ${service}`,
    "",
    "Please share customization options, minimum order quantity, pricing and delivery details.",
    "",
    "Thank you!",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const solutions = [
  {
    number: "01",
    title: "Branded Tissue Boxes",
    description:
      "Customized tissue boxes featuring your business logo, brand colors and visual identity.",
    icon: Package,
    features: [
      "Custom logo printing",
      "Branded box designs",
      "Business-specific packaging",
    ],
  },
  {
    number: "02",
    title: "Personalized Packaging",
    description:
      "Tissue packaging tailored to complement your brand and customer experience.",
    icon: Palette,
    features: [
      "Personalized artwork",
      "Custom packaging styles",
      "Brand-focused presentation",
    ],
  },
  {
    number: "03",
    title: "Bulk & Wholesale Supply",
    description:
      "Tissue supply solutions for businesses with recurring and bulk order requirements.",
    icon: Boxes,
    features: [
      "Bulk order inquiries",
      "Commercial tissue supply",
      "Business-specific requirements",
    ],
  },
];

const industries = [
  "Restaurants & Cafés",
  "Hotels & Hospitality",
  "Corporate Offices",
  "Healthcare Facilities",
  "Commercial Businesses",
  "Events & Catering",
];

const process = [
  {
    number: "01",
    title: "Share Requirements",
    description:
      "Tell us your preferred product, quantity and branding requirements.",
  },
  {
    number: "02",
    title: "Design & Quotation",
    description:
      "Discuss packaging options, artwork, pricing and order details.",
  },
  {
    number: "03",
    title: "Order & Supply",
    description:
      "Confirm your requirements and arrange production and delivery.",
  },
];

export default function CustomSolutionsPage() {
  return (
    <main className="pt-custom">

      {/* ================= HERO ================= */}

      <section className="pt-custom-hero">
        <div className="pt-custom-decoration" />

        <div className="pt-custom-container pt-custom-hero-inner">

          <div className="pt-custom-hero-content">

            <nav
              className="pt-custom-breadcrumb"
              aria-label="Breadcrumb"
            >
              <Link href="/">Home</Link>
              <ChevronRight size={13} />
              <span aria-current="page">
                Custom Solutions
              </span>
            </nav>

            <span className="pt-custom-eyebrow">
              DESIGNED FOR YOUR BRAND
            </span>

            <h1>
              Your Brand.
              <em>Your Identity.</em>
            </h1>

            <p>
              Personalized tissue packaging and wholesale
              solutions designed around your business.
            </p>

            <a
              href={getInquiryUrl("Custom Tissue Solutions")}
              target="_blank"
              rel="noopener noreferrer"
              className="pt-custom-primary-button"
            >
              Request a Quote
              <ArrowUpRight size={18} />
            </a>

          </div>

          <div className="pt-custom-hero-media">

            <Image
              src="/images/custom-packaging.webp"
              alt="Customized branded tissue packaging by Prime Traders"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 50vw"
              className="pt-custom-hero-image"
            />

          </div>

        </div>
      </section>

      {/* ================= SOLUTIONS ================= */}

      <section className="pt-custom-solutions">

        <div className="pt-custom-container">

          <div className="pt-custom-section-heading">

            <span className="pt-custom-eyebrow">
              OUR CUSTOM SOLUTIONS
            </span>

            <h2>
              Made for <em>Your Business.</em>
            </h2>

            <p>
              Practical tissue solutions with a personalized touch.
            </p>

          </div>

          <div className="pt-custom-solutions-grid">

            {solutions.map((solution) => {
              const Icon = solution.icon;

              return (
                <article
                  className="pt-custom-card"
                  key={solution.title}
                >

                  <div className="pt-custom-card-top">

                    <div className="pt-custom-card-icon">
                      <Icon size={27} strokeWidth={1.5} />
                    </div>

                    <span className="pt-custom-card-number">
                      {solution.number}
                    </span>

                  </div>

                  <h3>{solution.title}</h3>

                  <p>{solution.description}</p>

                  <ul className="pt-custom-features">

                    {solution.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2
                          size={15}
                          strokeWidth={1.7}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}

                  </ul>

                  <a
                    href={getInquiryUrl(solution.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pt-custom-card-link"
                  >
                    Request Quotation
                    <ArrowUpRight size={17} />
                  </a>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ================= INDUSTRIES ================= */}

      <section className="pt-custom-industries">

        <div className="pt-custom-container pt-custom-industries-inner">

          <div className="pt-custom-industries-heading">

            <span className="pt-custom-eyebrow">
              BUSINESS SOLUTIONS
            </span>

            <h2>
              Designed for
              <em>Every Industry.</em>
            </h2>

          </div>

          <div className="pt-custom-industries-grid">

            {industries.map((industry) => (
              <div
                className="pt-custom-industry"
                key={industry}
              >
                <CheckCircle2
                  size={17}
                  strokeWidth={1.6}
                />
                <span>{industry}</span>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= ORDER PROCESS ================= */}

      <section className="pt-custom-process">

        <div className="pt-custom-container">

          <div className="pt-custom-section-heading">

            <span className="pt-custom-eyebrow">
              SIMPLE & CONVENIENT
            </span>

            <h2>
              How It <em>Works.</em>
            </h2>

          </div>

          <div className="pt-custom-process-grid">

            {process.map((step) => (
              <article
                className="pt-custom-process-step"
                key={step.number}
              >

                <span className="pt-custom-step-number">
                  {step.number}
                </span>

                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="pt-custom-cta">

        <div className="pt-custom-container pt-custom-cta-inner">

          <div>

            <span className="pt-custom-eyebrow">
              LET&apos;S CREATE SOMETHING UNIQUE
            </span>

            <h2>
              Bring Your Brand <em>to Life.</em>
            </h2>

            <p>
              Discuss your custom tissue requirements with us.
            </p>

          </div>

          <a
            href={getInquiryUrl("Custom Branded Tissue Order")}
            target="_blank"
            rel="noopener noreferrer"
            className="pt-custom-primary-button"
          >
            <MessageCircle size={19} />
            Discuss Your Order
            <ArrowUpRight size={17} />
          </a>

        </div>

      </section>

    </main>
  );
}