import React from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/images/Logo/Logo.svg";
import { ImFacebook } from "react-icons/im";
import { BsInstagram } from "react-icons/bs";

const Sec_row = () => {
  return (
    <div className="bg-red-400() flex h-[300px]b space-x-56 px-56 py-8 ">
      
      <div className="flex flex-col items-center gap-y-2 bg-yellow-300(">
        <Image src={Logo} alt="logo" width={200} height={100} />
        <div className="flex gap-x-3 ">
          <Link href="">
            <BsInstagram className="text-Twilight-Azure" size={25} />
          </Link>
          <Link href="">
            <ImFacebook className="text-Twilight-Azure" size={25} />
          </Link>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-y-1 items-start">
        <p className="text-white font-bold mb-2 ">Menu</p>
        <Link href="" className="text-white">Qui sommes-nous ?</Link>
        <Link href="" className="text-white">Programmes</Link>
         <Link href="" className="text-white">Services</Link>
        <Link href="" className="text-white">Entreprises</Link>
      </div>

      <div className="flex flex-col justify-centerg items-start mb-2 ">
        <p className="text-white font-bold mt-3">Contact</p>
      </div>

    </div>
  );
};

export default Sec_row;
