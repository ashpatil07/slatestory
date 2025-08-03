import React, { useState } from "react";

// import m1 from "../Assests/megamenu/m1.jpg";
import m2 from "../Assests/megamenu/m2.jpg";
import m3 from "../Assests/megamenu/m3.jpg";
import m4 from "../Assests/megamenu/m4.jpg";
import m5 from "../Assests/megamenu/m5.jpg";
import m6 from "../Assests/megamenu/m6.jpg";
import m7 from "../Assests/megamenu/m7.jpg";
import m8 from "../Assests/megamenu/m8.jpg";
import m9 from "../Assests/megamenu/m9.jpg";
import m10 from "../Assests/megamenu/m10.jpg";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
const recommendation = [
  "Must Read",
  "Begginer Guide",
  "Top Article",
  "Top Categories",
];

const subItems: { [key: string]: { title: string; img: StaticImageData; url: string }[] } = {
  "Must Read": [
    { title: "Sailing the Coast of Maine: Hidden Gems", img: m2, url: "/subCategory" },
    { title: "Overcoming Fear and Anxiety While Sailing", img: m3, url: "/subCategoryPage" },
    { title: "Choosing the Right Pet for Your Sailing Lifestyle", img: m4, url: "/subCategory" },
    { title: "How to Make Money While Sailing: Freelancing and Remote Work Options", img: m5, url: "/subCategory" },
    { title: "The Ultimate Guide to First Aid on a Sailing Trip", img: m6, url: "/subCategory" },
  ],

  "Begginer Guide": [
    { title: "Boat Restoration Projects", img: m2, url: "/subCategory" },
    { title: "DIY Boat Projects", img: m3, url: "/subCategory" },
    { title: "Dinghy and Tender Options", img: m4, url: "/subCategory" },
    { title: "Electronics and Navigations Upgrades", img: m5, url: "/subCategory" },
    { title: "Interior Design and Organization", img: m6, url: "/subCategory" },
    { title: "Rigging and Sail Improvements", img: m7, url: "/subCategory" },
    { title: "Safety Equipment Upgrades", img: m8, url: "/subCategory" },
    { title: "Solar and Wind Power Systems", img: m9, url: "/subCategory" },
    { title: "Water Makers and Desalinations", img: m10, url: "/subCategory" },
  ],

  "Top Article": [
    { title: "Interior Design and Organization", img: m6, url: "/subCategory" },
    { title: "Rigging and Sail Improvements", img: m7, url: "/subCategory" },
    { title: "Safety Equipment Upgrades", img: m8, url: "/subCategory" },
    { title: "Solar and Wind Power Systems", img: m9, url: "/subCategory" },
    { title: "Water Makers and Desalinations", img: m10, url: "/subCategory" },
  ],

  "Top Categories": [
    { title: "Electronics and Navigations Upgrades", img: m5, url: "/subCategory" },
    { title: "Interior Design and Organization", img: m6, url: "/subCategory" },
    { title: "Rigging and Sail Improvements", img: m7, url: "/subCategory" },
    { title: "Safety Equipment Upgrades", img: m8, url: "/subCategory" },
    { title: "Dinghy and Tender Options", img: m4, url: "/subCategory" },
    { title: "Solar and Wind Power Systems", img: m9, url: "/subCategory" },
    { title: "Water Makers and Desalinations", img: m10, url: "/subCategory" },
  ],
};

const Recommendation: React.FC = () => {
  const [RecommendationCategory, setRecommendationCategory] = useState("Must Read");

  return (
    <div className="mega-menu-container">
      <h3>Recommendation</h3>
      <div className="mega-menu">
        <div className="mega-menu__left">
          <ul>
            {recommendation.map((rec) => (
              <li
                key={rec}
                className={RecommendationCategory === rec ? "active" : ""}
                onMouseEnter={() => setRecommendationCategory(rec)}
              >
                {rec}
              </li>
            ))}
          </ul>
        </div>

        <div className="mega-menu__right">
          {subItems[RecommendationCategory]?.map((item, index) => (
            <div className="mega-menu__item" key={index}>
              <Link href={item.url}>
                <Image src={item.img} alt={item.title} />
                <span>{item.title}</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recommendation;
