import Image from "next/image";

// components
import Header from "./Header";
import Description from "./Description";
import Button from "./Button";

// images
import business_img from "@/public/images/business.webp";

export default function About() {
  return (
    <div className="w-full md:flex-row md:justify-between flex flex-col items-center ">
      <div className="max-w-[500px] text-white flex flex-col px-3 md:px-0 gap-8 py-5">
        <Header title="Qui sommes-nous ?" />
        <Description
          description="La Cité du Numérique est plus qu'un simple incubateur. C'est un écosystème
      dynamique dédié à soutenir les entrepreneurs passionnés. De la validation
      de votre idée à la mise en œuvre de votre vision, nous sommes là à chaque
      étape"
        />
        <Button />
      </div>
      <div className="h-[320px] md:min-w-[400px] md:w-[400px] ">
        <Image
          src={business_img}
          className="w-full h-full object-cover rounded-t-xl rounded-br-xl rounded-bl-[40%]"
          width={900}
          height={900}
          alt="Immeuble de bureaux vu d’en bas"
        />
      </div>
    </div>
  );
}
