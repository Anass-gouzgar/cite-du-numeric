"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { RxHamburgerMenu } from "react-icons/rx";
import xIcon from "@/public/images/x.svg";
import { menu } from "@/content/navigation";

const linkClass =
  "w-fit text-sm relative before:content-[''] before:absolute before:-bottom-1 before:w-0 before:h-[1.5px] before:bg-white before:rounded-md hover:before:w-[60%] before:duration-300";

export default function Menu() {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Menu principal">
      {/* DESKTOP MENU */}
      <ul className="hidden lg:flex items-center text-white space-x-16">
        {menu.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={linkClass}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* MOBILE MENU */}
      {open && (
        <div
          id="mobile-menu"
          className="lg:hidden fixed right-0 top-0 bottom-0 w-[80%] max-w-[400px] h-screen bg-Midnight-Slate text-white shadow-2xl z-[999]"
        >
          <div className="w-full pt-10 px-3 flex justify-end">
            <button type="button" onClick={() => setOpen(false)} aria-label="Fermer le menu">
              <Image src={xIcon} className="w-10" alt="" />
            </button>
          </div>
          <ul className="flex flex-col items-center p-6 gap-y-8">
            {menu.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* MOBILE OPEN MENU ICON */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ouvrir le menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="lg:hidden block mr-2 text-gray-200 hover:text-gray-400 transition-all"
      >
        <RxHamburgerMenu size={40} />
      </button>
    </nav>
  );
}
