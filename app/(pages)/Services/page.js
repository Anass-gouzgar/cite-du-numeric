import Image from "next/image";
import PageBanner from "@/modules/Global/PageBanner";
import service from "@/public/images/Service.webp";
import { site } from "@/content/site";

export const metadata = {
  title: "Services",
  description: "Site web, design, étude de marché, espace événementiel, studios et domiciliation pour les startups.",
};

const DOTS = ["bg-Calm-Azure", "bg-Twilight-Azure", "bg-Skyline-Azure"];

export default function Services() {
  return (
    <main className="w-full flex flex-col items-center">
      <PageBanner
        title="Nos services"
        lines={["Tout ce dont une startup a besoin, au même endroit.", "Disponibles pendant et après les programmes."]}
        image="/images/news-2.webp"
      />

      <section className="w-full max-w-[1200px] px-6 py-20 flex flex-col lg:flex-row gap-14">
        <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 flex-1">
          {site.services.map((item, index) => (
            <li key={item.title} className="flex flex-col gap-3 text-white">
              <span className="relative w-fit text-4xl font-semibold">
                <span
                  aria-hidden
                  className={`absolute -top-[14px] -left-[16px] size-8 rotate-[50deg] ${DOTS[index % DOTS.length]}`}
                  style={{ clipPath: "circle(50% at 100% 50%)" }}
                />
                <span className="relative">{String(index + 1).padStart(2, "0")}</span>
              </span>
              <h2 className="text-xl">{item.title}</h2>
              <p className="text-sm font-light text-white/80 leading-6">{item.text}</p>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block w-[360px] shrink-0">
          <Image src={service} alt="Entrepreneurs en réunion dans l'espace de la Cité" className="w-full h-auto rounded-xl rounded-bl-[180px]" />
        </div>
      </section>
    </main>
  );
}
