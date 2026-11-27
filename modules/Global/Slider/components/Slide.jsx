"use client";
import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Card from "./Card.jsx";
import { site } from "@/content/site";

// icons
import leftArrow from "@/public/images/left-arrow.webp";
import rightArrow from "@/public/images/right-arrow.webp";

const arrowClass =
  "border border-white min-w-[50px] min-h-[50px] size-[50px] flex justify-center items-center rounded-full hover:opacity-90 duration-300 focus-visible:ring-2 focus-visible:ring-Calm-Azure outline-none";

// Testimonials from content/site.js
const Slide = () => {
  const [swiper, setSwiper] = useState(null);
  const items = site.testimonials;

  return (
    <div className="flex flex-col gap-14 w-full min-w-0">
      {/* min-w-0 + w-full: a Swiper inside a flex column otherwise grows without limit */}
      <Swiper
        className="w-full min-w-0"
        slidesPerView={1}
        spaceBetween={10}
        loop={items.length > 4}
        onSwiper={setSwiper}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: Math.min(2, items.length), spaceBetween: 20 },
          1024: { slidesPerView: Math.min(3, items.length), spaceBetween: 30 },
          1280: { slidesPerView: Math.min(4, items.length), spaceBetween: 30 },
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.name + item.quote.slice(0, 20)}>
            <Card name={item.name} quote={item.quote} photo={item.photo} role={item.role} company={item.company} />
          </SwiperSlide>
        ))}
      </Swiper>

      {items.length > 1 && (
        <div className="flex h-16 justify-center gap-20">
          <button type="button" onClick={() => swiper?.slidePrev()} aria-label="Témoignage précédent" className={arrowClass}>
            <Image src={leftArrow} className="w-6" alt="" />
          </button>
          <button type="button" onClick={() => swiper?.slideNext()} aria-label="Témoignage suivant" className={arrowClass}>
            <Image src={rightArrow} className="w-6" alt="" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Slide;
