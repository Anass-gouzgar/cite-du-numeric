import Banner from "@/modules/AboutUs/Banner";
import Mission from "@/modules/AboutUs/Mission";
import History from "@/modules/AboutUs/History";
import Team from "@/modules/AboutUs/Team";
import Values from "@/modules/AboutUs/Values";
import Successes from "@/modules/AboutUs/Successes";
import { site } from "@/content/site";

export const metadata = { title: "Qui sommes-nous ?" };

export default function AboutUs() {
  return (
    <main className="w-full flex flex-col items-center">
      <Banner />
      <Mission />
      <History />
      {site.team.length > 0 && <Team />}
      <Values />
      {site.testimonials.length > 0 && <Successes />}
    </main>
  );
}
