import { site } from "@/content/site";

const DOTS = ["bg-Calm-Azure", "bg-Twilight-Azure", "bg-Skyline-Azure"];

// Key numbers from content/site.js. Hidden until real figures are filled in.
export default function CountUp() {
  if (site.stats.length === 0) return null;
  return (
    <ul className="w-fit flex flex-wrap items-center gap-x-16 gap-y-6">
      {site.stats.map((stat, key) => (
        <li key={stat.label} className="flex flex-col items-center text-white">
          <span className="text-2xl relative">
            <span
              aria-hidden
              className={`absolute -top-[7px] -left-[9px] size-5 rotate-[50deg] ${DOTS[key % DOTS.length]}`}
              style={{ clipPath: "circle(50% at 100% 50%)" }}
            />
            <span className="relative z-10">{stat.value}</span>
          </span>
          <p className="font-light text-sm">{stat.label}</p>
        </li>
      ))}
    </ul>
  );
}
