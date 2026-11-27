import Description from "./components/Description";
import Header from "./components/Header";
import Slider from "@/modules/Global/Slider";

const Successes = function () {
  return (
    <section className="w-full min-w-0 flex flex-col gap-10 text-white text-center px-2 py-10">
      <Header header="Nos réussites" />
      <Description description="Quelques startups passées par la Cité du Numérique." />
      <div className="w-full min-w-0">
        <Slider />
      </div>
    </section>
  );
};

export default Successes;
