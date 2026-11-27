// components
import Header from "./components/Header";
import Description from "./components/Description";
import ServicesContainer from "./components/ServicesContainer";

export default function Services() {
  return (
    <section id="services" className="w-full max-w-[1200px] sm:px-5 px-6 py-10 scroll-mt-28">
      <div className="flex flex-col items-start md:items-center gap-7">
        <Header />
        <Description />
        <ServicesContainer />
      </div>
    </section>
  );
}
