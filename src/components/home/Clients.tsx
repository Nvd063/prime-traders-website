import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { showcaseBrands, type Client } from "@/data/clients";

import "./clients.css";

function LogoRow({
  items,
  reverse = false,
}: {
  items: Client[];
  reverse?: boolean;
}) {
  if (!items.length) return null;

  return (
    <div
      className={`pt-home-logo-row ${reverse ? "pt-home-logo-reverse" : ""}`}
      role="group"
      aria-label={reverse ? "More featured brand logos" : "Featured brand logos"}
      tabIndex={0}
      style={{ "--pt-logo-count": items.length } as CSSProperties}
    >
      <div className="pt-home-logo-track">
        {[0, 1].map((copy) => (
          <div
            className="pt-home-logo-group"
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((client) => (
              <div className="pt-home-client-item" key={client.logo}>
                <div className="pt-home-client-media">
                  <Image
                    src={client.logo}
                    alt={copy === 0 ? `${client.name} logo` : ""}
                    fill
                    sizes="(max-width: 767px) 138px, (max-width: 1024px) 160px, 186px"
                    className="pt-home-client-logo"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Clients() {
  const middle = Math.ceil(showcaseBrands.length / 2);

  return (
    <section
      className="pt-home-clients"
      aria-labelledby="home-clients-heading"
    >
      <div className="pt-home-clients-container">
        <div className="pt-home-clients-heading">
          <h2 id="home-clients-heading">
            Our Clients <em>&amp; Featured Brands.</em>
          </h2>
        </div>

        <div className="pt-home-clients-showcase">
          <LogoRow items={showcaseBrands.slice(0, middle)} />
          <LogoRow items={showcaseBrands.slice(middle)} reverse />
        </div>

        <div className="pt-home-clients-bottom">
          <Link href="/clients">
            Explore Our Clients
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
