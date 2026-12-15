import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

import { clients } from "@/data/clients";

import "./our-clients.css";

const whatsappUrl =
  "https://wa.me/923235052515?text=" +
  encodeURIComponent(
    "Assalam-o-Alaikum Prime Traders,\n\n" +
      "I am interested in your tissue supply and customized packaging solutions for my business.\n\n" +
      "Please share further details."
  );

export default function OurClientsPage() {
  return (
    <main className="pt-clients-page">

      {/* ================= HERO ================= */}

      <section className="pt-clients-hero">
        <div className="pt-clients-container">

          <nav
            className="pt-clients-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <span aria-current="page">Our Clients</span>
          </nav>

          <span className="pt-clients-eyebrow">
            RELATIONSHIPS BUILT ON QUALITY
          </span>

          <h1>
            Our Clients.
            <em>Our Pride.</em>
          </h1>

          <p>
            Building lasting business relationships through
            quality products and personalized solutions.
          </p>

        </div>
      </section>

      {/* ================= CLIENT SHOWCASE ================= */}

      <section
        className="pt-clients-showcase"
        aria-labelledby="clients-heading"
      >
        <div className="pt-clients-container">

          <div className="pt-clients-heading">

            <span className="pt-clients-eyebrow">
              OUR VALUED BUSINESS PARTNERS
            </span>

            <h2 id="clients-heading">
              Trusted by <em>Leading Brands.</em>
            </h2>

            <div className="pt-clients-heading-line" />

          </div>

          <div className="pt-clients-grid">

            {clients.map((client, index) => (
              <article
                key={client.name}
                className="pt-clients-card"
                style={{
                  animationDelay: `${index * 35}ms`,
                }}
              >

                <div className="pt-clients-logo">

                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    fill
                    sizes="(max-width: 767px) 33vw, (max-width: 1024px) 25vw, 20vw"
                    className="pt-clients-logo-image"
                  />

                </div>

                <h3>{client.name}</h3>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* ================= PARTNERSHIP CTA ================= */}

      <section className="pt-clients-cta">

        <div className="pt-clients-container pt-clients-cta-inner">

          <div>

            <span className="pt-clients-eyebrow">
              LET&apos;S WORK TOGETHER
            </span>

            <h2>
              Your Business.
              <em> Our Commitment.</em>
            </h2>

            <p>
              Partner with Prime Traders for your tissue supply
              and custom packaging requirements.
            </p>

          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pt-clients-button"
          >
            <MessageCircle size={19} />
            Partner With Us
            <ArrowUpRight size={17} />
          </a>

        </div>

      </section>

    </main>
  );
}