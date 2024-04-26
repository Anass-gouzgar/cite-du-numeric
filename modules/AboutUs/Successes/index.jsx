import Description from "./components/Description";
import Header from "./components/Header";
import Slider from "@/modules/Global/Slider";

const Successes = function () {
  return (
    <div className="w-[100%] flex flex-col gap-10 text-white text-center px-2 py-10">
      <Header header="Nos réussites" />
      <Description description="Découvrez les histoires de réussite inspirantes des startups que nous avons accompagnées." />
      <div className=" ">
        <Slider />
      </div>
    </div>
  );
};

export default Successes;
