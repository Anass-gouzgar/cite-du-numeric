import Link from "next/link";
import { site } from "@/content/site";

const DOTS = ["bg-Calm-Azure", "bg-Twilight-Azure", "bg-Skyline-Azure"];

export default function ServicesList() {
  return (
    <ul className="w-[300px] flex flex-col items-start md:space-y-4">
      {site.services.map((item, key) => (
        <li key={item.title} className="flex flex-col text-white">
          <Link href="/Services" className={`relative group ${key !== site.services.length - 1 ? "mb-14" : ""}`}>
            <span
              aria-hidden
              className={`absolute -top-[16px] -left-[18px] size-8 rotate-[50deg] ${DOTS[key % DOTS.length]}`}
              style={{ clipPath: "circle(50% at 100% 50%)" }}
            />
            <span className="relative z-10 block font-semibold text-4xl">{String(key + 1).padStart(2, "0")}</span>
            <span className="block font-light text-xl group-hover:text-Calm-Azure duration-300">{item.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
