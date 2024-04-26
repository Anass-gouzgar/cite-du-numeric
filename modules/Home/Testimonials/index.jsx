import Description from "./components/Description";
import Header from "./components/Header";
import Slider from "@/modules/Global/Slider";

const Testimonials = function () {
  return (
    <div className="w-[100%] flex flex-col gap-10 text-white md:text-center px-6 py-10">
      <Header header="Témoignages" />
      <Description description="Découvrez les histoires inspirantes de nos entrepreneurs et comment CDN a joué un rôle clé dans leur succès." />
      <div className=" ">
        <Slider />
      </div>
    </div>
  );
};

export default Testimonials;
