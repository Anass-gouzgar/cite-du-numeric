import Header from "@/modules/AboutUs/Banner/components/Header";
import Description from "@/modules/AboutUs/Banner/components/Description";

const Banner = () => {
  return (
    <div className="ContactUsBg w-full max-w-[1450px] min-h-[500px] md:min-h-[500px] rounded-xl flex mx-auto sm:px-5 md:mt-6 px-6 md:px-0">
      <div className="flex flex-col gap-y-6 mt-44 md:ml-32 md:mt-44 md:w-[60%]">
        <Header header="Contactez-nous" />
        <Description
          description={[
            "Cité du Numérique : Là où les Idées Prennent Vie.",
            "Votre partenaire pour l'innovation et le succès entrepreneurial.",
          ]}
        />
      </div>
    </div>
  );
};

export default Banner;
