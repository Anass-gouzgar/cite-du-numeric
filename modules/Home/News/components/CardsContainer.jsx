import React from "react";
import Card from "./Card";
import bgNews1 from "@/public/images/news-1.webp";
import bgNews2 from "@/public/images/news-2.webp";

const CardsContainer = () => {
  const cardsData = [
    {
      title: "Lorem ipsum dolor sit amet",
      Description: "Lorem ipsum dolor sit amet",
      // bgImage: {bgNews1},
      bgImage: "news-1.webp",
    },
    {
      title: "Lorem ipsum dolor sit amet",
      Description: "Lorem ipsum dolor sit amet",
      // bgImage: { bgNews2 },
      bgImage: "news-2.webp",
    },
  ];
  return (
    <div className="flex flex-col justify-center max-w-[1200px] lg:flex lg:flex-row lg:space-x-10 lg:p-4 ">
      {cardsData?.map((card, index) => (
           <Card key={index} title={card.title} description={card.Description} bgImage={card.bgImage} />
       
      ))}
    </div>
  );
};

export default CardsContainer;
