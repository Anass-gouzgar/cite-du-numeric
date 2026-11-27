import Image from "next/image";

// components
import Header from "./components/Header";
import Description from "./components/Description";
import Button from "./components/Button";
import work_img from "@/public/images/work.webp";
import { site } from "@/content/site";

const history = site.foundedYear
  ? `Créée en ${site.foundedYear}, la Cité du Numérique accompagne les porteurs de projets, de la validation de l'idée au lancement de l'entreprise.`
  : "La Cité du Numérique accompagne les porteurs de projets, de la validation de l'idée au lancement de l'entreprise.";



export default function History() {
  return (
    <div className="w-full max-w-[1200px] md:flex-row md:justify-between flex flex-col-reverse items-center px-6 md:px-16 xl:px-0">
      <div className="max-w-[500px] flex flex-col gap-8 py-5">
        <Header title="Notre histoire" />
        <Description description={history} />

        <Image
          src={work_img}
          className="w-full h-full object-cover md:hidden block rounded-b-xl rounded-tl-xl rounded-tr-[30%] "
          width={900}
          height={900}
          alt="Entrepreneurs au travail"
        />

        <Button />
      </div>
      <div className="h-[500px] w-[330px] hidden md:block marker:md:min-w-[450px] ">
        <Image
          src={work_img}
          className="w-full h-full object-cover rounded-b-xl rounded-tl-xl rounded-tr-[30%]"
          width={900}
          height={900}
          alt="Entrepreneurs au travail"
        />
      </div>
    </div>
  );
}
