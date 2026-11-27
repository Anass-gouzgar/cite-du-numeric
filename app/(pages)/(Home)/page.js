import Hero from "@/modules/Home/Hero";
import Partners from "@/modules/Home/Partners";
import AboutUs from "@/modules/Home/AboutUs";
import Services from "@/modules/Home/Services";
import Testimonials from "@/modules/Home/Testimonials";
import News from "@/modules/Home/News";
import { site } from "@/content/site";

// Sections fed by content/site.js only render once there is real content for them.
export default function Home() {
  return (
    <main className="w-full flex flex-col items-center">
      <Hero />
      {site.partners.length > 0 && <Partners />}
      <AboutUs />
      <Services />
      {site.testimonials.length > 0 && <Testimonials />}
      {site.news.length > 0 && <News />}
    </main>
  );
}
