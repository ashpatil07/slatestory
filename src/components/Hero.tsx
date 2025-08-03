import React from "react";
import heroImage from "../Assests/main-image.png";
import Image from "next/image";
import Link from "next/link";
const Hero = () => {
  return (
    <div className="hero">
      <Link href="/article/building-a-custom-dining-table">
        <Image
          src={heroImage.src}
          alt="Sailing Boats"
          className="hero__image"
          width={heroImage.width}
          height={heroImage.height}
          style={{ width: "100%", height: "auto" }}
        />
      </Link>

      <p className="hero__text">
        The Nautical Nomad – your essential guide to embracing the sea, seeking
        adventure, and living a life untethered.
      </p>
    </div>
  );
};

export default Hero;
