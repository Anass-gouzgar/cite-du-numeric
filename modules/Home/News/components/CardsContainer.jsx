import Card from "./Card";
import { site } from "@/content/site";

const CardsContainer = () => {
  return (
    <div className="flex flex-col justify-center max-w-[1200px] lg:flex-row lg:space-x-10 lg:p-4">
      {site.news.map((item) => (
        <Card key={item.title} title={item.title} text={item.text} image={item.image} url={item.url} />
      ))}
    </div>
  );
};

export default CardsContainer;
