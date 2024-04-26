"use client";
import { useState } from "react";
import Image from "next/image";
import profile from "@/public/images/profile.png";
import companyLogo from "@/public/images/company-logo.png";
import Card from "./Card.jsx";

// icons
import leftArrow from "@/public/images/left-arrow.webp";
import rightArrow from "@/public/images/right-arrow.webp";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
// import Swiper and modules styles
import "swiper/css";

const cardsData = [
  {
    name: "Adrien Rossignol",
    description:
      "My team and I are strong believers that personalized videos are a powerful way to build trusted relationships with our customers, and Potion is helping us do exactly that.",
    profile: profile,
    role: "Sales & Marketing Director",
    company: "OVH",
    companyLogo: companyLogo,
  },
  {
    name: "Adrien Rossignol",
    description:
      "My team and I are strong believers that personalized videos are a powerful way to build trusted relationships with our customers, and Potion is helping us do exactly that.",
    profile: profile,
    role: "Sales & Marketing Director",
    company: "OVH",
    companyLogo: companyLogo,
  },
  {
    name: "Adrien Rossignol",
    description:
      "My team and I are strong believers that personalized videos are a powerful way to build trusted relationships with our customers, and Potion is helping us do exactly that.",
    profile: profile,
    role: "Sales & Marketing Director",
    company: "OVH",
    companyLogo: companyLogo,
  },
  {
    name: "Adrien Rossignol ",
    description:
      "My team and I are strong believers that personalized videos are a powerful way to build trusted relationships with our customers, and Potion is helping us do exactly that.",
    profile: profile,
    role: "Sales & Marketing Director",
    company: "OVH",
    companyLogo: companyLogo,
  },
  {
    name: "Adrien Rossignol",
    description:
      "My team and I are strong believers that personalized videos are a powerful way to build trusted relationships with our customers, and Potion is helping us do exactly that.",
    profile: profile,
    role: "Sales & Marketing Director",
    company: "OVH",
    companyLogo: companyLogo,
  },
  {
    name: "Adrien Rossignol",
    description:
      "My team and I are strong believers that personalized videos are a powerful way to build trusted relationships with our customers, and Potion is helping us do exactly that.",
    profile: profile,
    role: "Sales & Marketing Director",
    company: "OVH",
    companyLogo: companyLogo,
  },
  {
    name: "Adrien Rossignol",
    description:
      "My team and I are strong believers that personalized videos are a powerful way to build trusted relationships with our customers, and Potion is helping us do exactly that.",
    profile: profile,
    role: "Sales & Marketing Director",
    company: "OVH",
    companyLogo: companyLogo,
  },
  {
    name: "Adrien Rossignol",
    description:
      "My team and I are strong believers that personalized videos are a powerful way to build trusted relationships with our customers, and Potion is helping us do exactly that.",
    profile: profile,
    role: "Sales & Marketing Director",
    company: "OVH",
    companyLogo: companyLogo,
  },
];

const Index = () => {
  const [swiper, setSwiper] = useState(null);
  return (
    <div className="flex flex-col gap-14">
      {/* swiper */}
      <div className=" ">
        <Swiper
          spaceBetween={10}
          loop={true}
          slidesPerView={3}
          className=" "
          onSwiper={(swiper) => {
            setSwiper(swiper);
          }}
          breakpoints={{
            0: {
              slidesPerView: 1, 
            },
            640: {
              slidesPerView: 1, 
              spaceBetween: 10, 
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3, 
              spaceBetween: 30,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
          }}
        >
          {cardsData?.map((card, index) => (
            <SwiperSlide
              key={index}
              className="mr-10 w-[200px]  "
            >
              <Card
                name={card.name}
                description={card.description}
                profile={card.profile}
                role={card.role}
                company={card.company}
                companyLogo={card.companyLogo}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* nav buttons */}
      <div className="flex h-16 justify-center gap-20 ">
        <button
          onClick={() => swiper.slidePrev()}
          type="button"
          className="border border-white min-w-[50px] min-h-[50px] size-[50px] flex justify-center items-center rounded-full hover:opacity-90 duration-300"
        >
          <Image src={leftArrow} className={`w-6`} alt="left arrow" />
        </button>
        <button
          onClick={() => swiper.slideNext()}
          type="button"
          className="border border-white min-w-[50px] min-h-[50px] size-[50px] flex justify-center items-center rounded-full hover:opacity-90 duration-300"
        >
          <Image src={rightArrow} className={`w-6`} alt="right arrow" />
        </button>
      </div>
    </div>
  );
};

export default Index;
