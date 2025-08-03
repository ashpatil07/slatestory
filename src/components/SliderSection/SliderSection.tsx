import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Swiper as SwiperType } from "swiper";
import LeftArrow from "../../Assests/left_arrow.svg";
import RightArrow from "../../Assests/right_arrow.svg";
import Image from "next/image";
const SliderSection: React.FC = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      text: "Protect your family from the elements and enhance your sailing experience by building a custom dodger and bimini for your boat.",
      title: "Building a Custom Cockpit Enclosure",
    },
    {
      text: "Upgrade your onboard safety by installing high-quality lifelines and harness points.",
      title: "Upgrading Safety Equipment",
    },
    {
      text: "Ensure smooth sailing with custom cockpit organization solutions tailored to your vessel.",
      title: "Organizing Your Cockpit",
    },
  ];

  const totalSlides = slides.length;

  const handleSlideChange = (swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex); // use realIndex for looping support
  };

  const getPreviousIndex = () => (activeIndex - 1 + totalSlides) % totalSlides;
  const getNextIndex = () => (activeIndex + 1) % totalSlides;

  return (
    <div className="slider-wrapper">
      {/* LEFT Dynamic - Previous Slide */}
      <div
        className="nav-info prev "
        onClick={() => swiperRef.current?.slidePrev()}
      >
        <div className="arrow">
          <Image src={RightArrow} alt="Next" width={50} height={50} />
        </div>
        <p>Previous Story</p>
        <strong>{slides[getPreviousIndex()].title}</strong>
      </div>

      {/* Swiper Slide */}
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={handleSlideChange}
        modules={[Navigation]}
        loop={true}
        className="custom-swiper"
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="main-text">{item.text}</div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* RIGHT Dynamic - Next Slide */}
      <div
        className="nav-info next"
        onClick={() => swiperRef.current?.slideNext()}
      >
        <div className="arrow">
          {" "}
          <Image src={LeftArrow} alt="Next" width={50} height={50} />
        </div>
        <p>Next Story</p>
        <strong>{slides[getNextIndex()].title}</strong>
      </div>
    </div>
  );
};

export default SliderSection;
