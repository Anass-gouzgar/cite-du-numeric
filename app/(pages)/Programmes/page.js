import PageBanner from "@/modules/Global/PageBanner";
import Testimonials from "@/modules/Home/Testimonials";
import { site } from "@/content/site";

export const metadata = {
  title: "Programmes",
  description: "Pré-incubation, incubation et accélération : un accompagnement adapté à l'avancement de votre projet.",
};

const DOTS = ["bg-Calm-Azure", "bg-Twilight-Azure", "bg-Skyline-Azure"];

export default function Programmes() {
  return (
    <main className="w-full flex flex-col items-center">
      <PageBanner
        title="Nos programmes"
        lines={["Trois programmes, selon l'avancement de votre projet.", "De l'idée au Demo Day."]}
        image="/images/thumbnail.webp"
      />

      <section className="w-full max-w-[1200px] px-6 py-20 grid gap-8 md:grid-cols-3">
        {site.programs.map((program, index) => (
          <article key={program.name} className="flex flex-col gap-4 rounded-3xl rounded-tr-[4rem] border border-white/10 bg-white/5 p-8 text-white">
            <span className="relative w-fit text-4xl font-semibold">
              <span
                aria-hidden
                className={`absolute -top-[14px] -left-[16px] size-8 rotate-[50deg] ${DOTS[index % DOTS.length]}`}
                style={{ clipPath: "circle(50% at 100% 50%)" }}
              />
              <span className="relative">{String(index + 1).padStart(2, "0")}</span>
            </span>
            <div>
              <h2 className="text-2xl">{program.name}</h2>
              <p className="text-Calm-Azure text-sm mt-1">{program.duration}</p>
            </div>
            <p className="text-sm font-light text-white/80">{program.audience}</p>
            <ul className="flex flex-col gap-2 text-sm font-light">
              {program.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span aria-hidden className="text-Calm-Azure">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {site.testimonials.length > 0 && <Testimonials />}
    </main>
  );
}
