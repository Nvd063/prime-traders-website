
import Image from "next/image";
import { siteConfig } from "@/data/site";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-6">
      <div className="w-full max-w-3xl text-center">

        <Image
          src={siteConfig.logo}
          alt="Prime Traders"
          width={320}
          height={145}
          priority
          className="mx-auto mb-10 h-auto w-[220px] sm:w-[300px]"
        />

        <div className="mx-auto mb-8 h-px w-20 bg-gold" />

        <p className="eyebrow mb-5">
          Premium Tissue & Packaging Solutions
        </p>

        <h1 className="text-5xl text-primary sm:text-7xl lg:text-8xl">
          Premium Quality,
          <span className="block italic">
            Everyday Comfort.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
          Exceptional tissue products and customized packaging
          solutions, thoughtfully designed for your business.
        </p>

      </div>
    </main>
  );
}
