"use client";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { site } from "@/content/site";

export default function Partners() {
  return (
    <section id="partenaires" aria-label="Entreprises partenaires" className="w-full py-16 scroll-mt-28">
      <Marquee speed={40} pauseOnHover>
        {site.partners.map((partner) => (
          <Image
            key={partner.name}
            src={partner.logo}
            width={200}
            height={100}
            className="mr-24 h-10 w-auto opacity-60 hover:opacity-100 duration-300"
            alt={partner.name}
            unoptimized
          />
        ))}
      </Marquee>
    </section>
  );
}
