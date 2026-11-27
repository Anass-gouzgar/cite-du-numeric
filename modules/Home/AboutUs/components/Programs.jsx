import Image from "next/image";

// components
import Header from "./Header";
import Description from "./Description";
import Button from "./Button";

// images
import work_img from "@/public/images/work.webp";

export default function Programs() {
  return (
    <section
      id="programmes"
      className="w-full md:flex-row md:justify-between flex flex-col-reverse items-center mx-auto scroll-mt-28"
    >
      <div className="h-[350px] min-w-full md:h-[500px] md:min-w-[400px]">
        <Image
          src={work_img}
          className="w-full h-full object-cover rounded-b-xl rounded-tl-xl rounded-tr-[30%]"
          width={900}
          height={900}
          alt="Équipe en atelier autour d'une table"
        />
      </div>
      <div className="max-w-[500px] text-white flex flex-col px-3 md:px-0 gap-8 py-5">
        <Header title="Nos programmes d'accompagnement" />
        <Description description="L'accompagnement suit l'avancement de votre projet. On commence par valider l'idée, puis on vous aide à construire, à vous lancer et à trouver vos premiers clients." />
        <Button href="/Programmes" />
      </div>
    </section>
  );
}
