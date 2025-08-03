import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import la1 from "../../Assests/lt1.png";
import la2 from "../../Assests/lt2.jpg";
import la3 from "../../Assests/lt3.jpg";
import la4 from "../../Assests/lt4.jpg";
import LeftArrow from "../../Assests/left_arrow.svg";
import RightArrow from "../../Assests/right_arrow.svg";
import Image from "next/image";
const slides = [
  {
    title: "Destinations and Cruising Routes",
    subtitle: "Read Article",
    image: la1,
  },
  {
    title: "Entertainment and Hobbies",
    subtitle: "Read Article",
    image: la2,
  },
  {
    title: "Environmental Responsibility",
    subtitle: "Read Article",
    image: la3,
  },
  {
    title: "Family Life on a Boat",
    subtitle: "Read Article",
    image: la4,
  },
  {
    title: "Destinations and Cruising Routes",
    subtitle: "Read Article",
    image: la1,
  },
  {
    title: "Entertainment and Hobbies",
    subtitle: "Read Article",
    image: la2,
  },
  {
    title: "Environmental Responsibility",
    subtitle: "Read Article",
    image: la3,
  },
  {
    title: "Family Life on a Boat",
    subtitle: "Read Article",
    image: la4,
  },
];

const ImageCardSlider = () => {
  return (
    <div className="image-slider-container">
      <div className="custom-nav-button custom-prev">
        <Image src={RightArrow} alt="Previous" width={50} height={50} />
      </div>
      <div className="custom-nav-button custom-next">
        <Image src={LeftArrow} alt="Next" width={50} height={50} />
      </div>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        loop={true}
        spaceBetween={14}
        slidesPerView={1}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="slide-card"
              // style={{ backgroundImage: `url(${slide.image})` }}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                style={{ objectFit: "cover" }}
                priority
              />
              <div className="overlay">
                <h3>{slide.title}</h3>
                <p>{slide.subtitle}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ImageCardSlider;
