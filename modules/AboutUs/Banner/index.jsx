import Header from "@/modules/AboutUs/Banner/components/Header";
import Button from "@/modules/AboutUs/Banner/components/Button";
import Description from "@/modules/AboutUs/Banner/components/Description";
import React from "react";

const Banner = () => {
  return (
    <div className="AboutUsBg w-full max-w-[1450px] min-h-[500px] rounded-xl flex mx-auto pb-4 md:pb-0 sm:px-5 px-2 md:mt-6">
      <div className="flex flex-col px-3 w-full mt-44 gap-y-6 md:w-[60%] md:ml-32 ">
        <Header header="Qui sommes-nous ?" />
        <Description
          description={[
            "Bienvenue à la Cité du Numérique : Votre Partenaire pour l'Innovation.",
            "Où les idées deviennent réalité.",
          ]}
        />
        <Button />
      </div>
    </div>
  );
};

export default Banner;
