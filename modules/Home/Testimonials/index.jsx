import Description from "./components/Description";
import Header from "./components/Header";
import Slider from "@/modules/Global/Slider";

const Testimonials = function () {
  return (
    <section className="w-full min-w-0 flex flex-col gap-10 text-white md:text-center px-6 py-10">
      <Header header="Témoignages" />
      <Description description="Ce que disent les entrepreneurs que nous accompagnons." />
      <div className="w-full min-w-0">
        <Slider />
      </div>
    </section>
  );
};

export default Testimonials;
