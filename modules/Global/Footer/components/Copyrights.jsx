import { site } from "@/content/site";
import CurrentYear from "./CurrentYear";

const Copyrights = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-1 bg-white text-black py-3 px-4 text-center">
      <p className="text-sm">
        © <CurrentYear buildYear={new Date().getFullYear()} /> {site.name}
      </p>
      {site.demo && (
        <p className="text-xs text-black/60">
          Site de démonstration : les témoignages, chiffres, partenaires et actualités sont des exemples.
        </p>
      )}
    </div>
  );
};

export default Copyrights;
