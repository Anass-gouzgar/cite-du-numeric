import Image from "next/image";
import PageBanner from "@/modules/Global/PageBanner";
import { site } from "@/content/site";

export const metadata = {
  title: "Entreprises",
  description: "Les entreprises partenaires de la Cité du Numérique et ce qu'elles gagnent à travailler avec nos startups.",
};

export default function Entreprises() {
  return (
    <main className="w-full flex flex-col items-center">
      <PageBanner
        title="Entreprises"
        lines={["Ils travaillent avec nos startups.", "Votre entreprise peut les rejoindre."]}
        image="/images/about-us-header.webp"
      />

      {site.partners.length > 0 && (
        <section className="w-full max-w-[1200px] px-6 pt-20 flex flex-col gap-10 text-white">
          <h2 className="text-3xl md:text-center">Nos partenaires</h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {site.partners.map((partner) => (
              <li key={partner.name} className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 h-28 px-6">
                <Image src={partner.logo} alt={partner.name} width={220} height={48} className="h-9 w-auto" unoptimized />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="w-full max-w-[1200px] px-6 py-20 flex flex-col gap-10 text-white">
        <h2 className="text-3xl md:text-center">Pourquoi travailler avec nos startups ?</h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {site.partnerBenefits.map((benefit) => (
            <li key={benefit.title} className="flex flex-col gap-2 border-t-2 border-Calm-Azure pt-5">
              <h3 className="text-xl">{benefit.title}</h3>
              <p className="text-sm font-light text-white/80 leading-6">{benefit.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
