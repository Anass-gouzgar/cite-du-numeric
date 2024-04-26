"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

// icons
import xIcon from "@/public/images/x.svg";
import { RxHamburgerMenu } from "react-icons/rx";

// data
const menu = [
  {
    label: "Qui sommes-nous ?",
    navigateTo: "/AboutUs",
  },
  {
    label: "Programmes",
    navigateTo: "/",
  },
  {
    label: "Services",
    navigateTo: "/",
  },
  {
    label: "Entreprises",
    navigateTo: "/",
  },
  {
    label: "Contact",
    navigateTo: "/Contact",
  },
];

export default function Menu() {
  const [isOpen, setIsOpen] = useState(true);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
    <nav>
      {/* DESKTOP MENU */}
      <ul className="hidden lg:flex items-center text-white space-x-16">
        {menu?.map((item, key) => (
          <li key={key}>
            <Link
              href={item?.navigateTo}
              className="w-fit text-sm relative before:content-[''] before:absolute before:-bottom-1 before:w-0 before:h-[1.5px] before:bg-white before:rounded-md hover:before:w-[60%] before:duration-300"
            >
              {item?.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* MOBILE MENU */}
      <ul
        className={`lg:hidden block absoluteg items-center w-[80%] max-w-[400px] right-0 top-0 bottom-0 fixed h-screen bg-Midnight-Slate text-white shadow-2xl z-[999] ${
          isOpen ? "hidden" : "block"
        }`}
      >
        <div className="w-full pt-10 px-3 flex justify-end ">
          <button onClick={() => setIsOpen(true)}>
            {/* close menu icon */}
            <Image src={xIcon} className="w-10" alt="close-menu icon" />
          </button>
        </div>
        <div className="h-full flex flex-col items-center p-6 gap-y-8 bg-blue-600u">
          {menu?.map((item, key) => (
            <li key={key}>
              <Link
                href={item?.navigateTo}
                className="flex flex-col items-center justify-center gap-10 h-full w-full w-fitl text-sm relative before:content-[''] before:absolute before:-bottom-1 before:w-0 before:h-[1.5px] before:bg-white before:rounded-md hover:before:w-[60%] before:duration-300"
              >
                {item?.label}
              </Link>
            </li>
          ))}
        </div>
      </ul>

      {/* MOBILE OPEN MENU ICON */}
      <button className="lg:hidden block mr-2">
        <span
          className="cursor-pointer text-gray-200 hover:text-gray-400 transition-all"
          onClick={toggleMenu}
        >
          <RxHamburgerMenu size={40} className="" />
        </span>
      </button>
    </nav>
  );
}
