import React from "react";
import about from "../Assests/about.svg";
import Link from "next/link";
import Image from "next/image";
const AboutUs = () => {
  return (
    <>
      <div className="heading-main mt-2">
        <h2>About Nautical Nomad</h2>

        <p>
          At Nautical Nomad, we&apos;re more than just a website – we&apos;re a
          captivating voyage into the world of sailing, tailored for both
          seasoned mariners and those captivated by the allure of the open sea.
          Our journey began with a passion for sharing the maritime experience,
          offering a virtual helm for adventurers and enthusiasts alike to
          embark on a digital odyssey.
        </p>

        <p>
          We&apos;re a dedicated crew of sailors, explorers, and storytellers,
          united by our love for the sea. With each article, insight, and advice
          we provide, we aim to ignite the spirit of adventure and empower you
          to navigate the maritime world with confidence.
        </p>
      </div>

      <div className="about">
        <Image src={about} alt="" />
      </div>

      <div className="heading-main mt-2">
        <p>
          Nautical Nomad isn&apos;t just a collection of words; it&apos;s a
          testament to the maritime way of life. From unraveling the mysteries
          of sailing techniques to delving into the practicalities of life
          aboard, we&apos;re here to guide you through every wave and discovery.
          Join us on this maritime odyssey – a journey where curiosity meets
          expertise, and where the vast expanse of the sea is woven into each
          digital page.
        </p>

        <p>
          As fellow sailors, we understand that the sea has an uncanny ability
          to stir the soul and awaken a sense of wonder. Our &apos;About&apos;
          page is a celebration of the community that has found a home within
          our digital port. Whether you&apos;re a seasoned mariner charting new
          courses or a landlubber dreaming of your first voyage, Nautical Nomad
          is a place where stories are shared, connections are forged, and the
          maritime spirit is celebrated.
        </p>

        <p>
          Our commitment extends beyond the screen – it&apos;s a commitment to
          cultivating a space where maritime enthusiasts of all backgrounds can
          come together to learn, share, and embark on a collective journey. We
          invite you to navigate through our virtual logbook, where each entry
          is a testament to the timeless beauty and intrigue of life on the
          water. Join us as we set sail on a voyage of discovery, camaraderie,
          and endless horizons.
        </p>
      </div>

      <div className="mt-2 backToHome">
        <Link href="/">Back To Top</Link>
      </div>
      <div className="seprator mt-2"></div>
    </>
  );
};

export default AboutUs;
