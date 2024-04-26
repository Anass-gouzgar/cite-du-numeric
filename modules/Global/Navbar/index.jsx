"use client";
import { useEffect, useState } from "react";

// components
import Logo from "./components/Logo";
import Menu from "./components/Menu";

export default function Navbar() {
    const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
    };

    // Attach the event listener when the component mounts
    window.addEventListener("scroll", handleScroll);

    // Remove the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array means this effect runs once on mount

  const headerClass = scrolling ? "shadow-xl bg-Midnight-Slate/45 pt-10" : "top-10";
  return (
    <header
      className={`w-full flex justify-center items-center fixed left-0 right-0 z-50 ${headerClass}`}
    >
      <div className={`w-full max-w-[1400px] flex justify-between items-center sm:px-5 px-2 `}>
        <Logo />
        <Menu />
      </div>
    </header>
  );
}
