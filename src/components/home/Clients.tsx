import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { clients, type Client } from "@/data/clients";

import "./clients.css";

function LogoRow({
  items,
  reverse = false,
}: {
  items: Client[];
  reverse?: boolean;
}) {
  return (
    <div
      className={`pt-logo-row ${reverse ? "pt-logo-reverse" : ""}`}
    >
      <div className="pt-logo-track">
        {[0, 1].map((copy) => (
          <div
            className="pt-logo-group"
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((client) => (
              <div
                className="pt-client-item"
                key={client.name}
              >
                <Image
                  src={client.logo}
                  alt={copy === 0 ? `${client.name} logo` : ""}
                  width={400}
                  height={200}
                  sizes="(max-width: 767px) 135px, 200px"
                  className="pt-client-logo"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Clients() {
  const firstRow = clients.slice(0, 8);
  const secondRow = clients.slice(8);

  return (
    <section
      className="pt-clients"
      aria-labelledby="clients-heading"
    >
      <div className="pt-clients-container">
        <div className="pt-clients-heading">
          <span className="pt-clients-eyebrow">
            <i />
            OUR CLIENTS
            <i />
          </span>

          <h2 id="clients-heading">
            Trusted by <em>Leading Brands.</em>
          </h2>
        </div>

        <div className="pt-clients-showcase">
          <LogoRow items={firstRow} />

          <LogoRow
            items={secondRow}
            reverse
          />
        </div>

        <div className="pt-clients-bottom">
          <Link href="/clients">
            Explore Our Clients
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}