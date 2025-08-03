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
const categories = [
  "Boat Upgrades",
  "Cruising Routes",
  "Entertainment & Hobbies",
  "Eco-Friendly Practices",
  "Family Life At Boat",
  "Finances & Budgeting",
  "Health & Fitness at Sea",
  "Personal Stories & Interviews",
  "Sailing Basics",
  "Sailing Techniques",
];

const subItems: { [key: string]: { title: string; img: StaticImageData; url: string }[] } = {
  "Boat Upgrades": [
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

  "Cruising Routes": [
    { title: "Rigging and Sail Improvements", img: m7, url: "/subCategory" },
    { title: "Safety Equipment Upgrades", img: m8, url: "/subCategory" },
    { title: "Solar and Wind Power Systems", img: m9, url: "/subCategory" },
    { title: "Water Makers and Desalinations", img: m10, url: "/subCategory" },
    { title: "Boat Restoration Projects", img: m2, url: "/subCategory" },
    { title: "DIY Boat Projects", img: m3, url: "/subCategory" },
    { title: "Dinghy and Tender Options", img: m4, url: "/subCategory" },
    { title: "Electronics and Navigations Upgrades", img: m5, url: "/subCategory" },
    { title: "Interior Design and Organization", img: m6, url: "/subCategory" },
  ],

  "Entertainment & Hobbies": [
    { title: "Interior Design and Organization", img: m6, url: "/subCategory" },
    { title: "Rigging and Sail Improvements", img: m7, url: "/subCategory" },
    { title: "Safety Equipment Upgrades", img: m8, url: "/subCategory" },
    { title: "Solar and Wind Power Systems", img: m9, url: "/subCategory" },
    { title: "Boat Restoration Projects", img: m2, url: "/subCategory" },
    { title: "DIY Boat Projects", img: m3, url: "/subCategory" },
    { title: "Dinghy and Tender Options", img: m4, url: "/subCategory" },
    { title: "Electronics and Navigations Upgrades", img: m5, url: "/subCategory" },
  ],

  "Family Life At Boat": [
    { title: "Electronics and Navigations Upgrades", img: m5, url: "/subCategory" },
    { title: "Interior Design and Organization", img: m6, url: "/subCategory" },
    { title: "Rigging and Sail Improvements", img: m7, url: "/subCategory" },
    { title: "Safety Equipment Upgrades", img: m8, url: "/subCategory" },
    { title: "Solar and Wind Power Systems", img: m9, url: "/subCategory" },
  ],

  "Eco-Friendly Practices": [
    { title: "DIY Boat Projects", img: m3, url: "/subCategory" },
    { title: "Dinghy and Tender Options", img: m4, url: "/subCategory" },
    { title: "Electronics and Navigations Upgrades", img: m5, url: "/subCategory" },
    { title: "Interior Design and Organization", img: m6, url: "/subCategory" },
    { title: "Rigging and Sail Improvements", img: m7, url: "/subCategory" },
  ],

  "Finances & Budgeting": [
    { title: "Dinghy and Tender Options", img: m4, url: "/subCategory" },
    { title: "Electronics and Navigations Upgrades", img: m5, url: "/subCategory" },
    { title: "Interior Design and Organization", img: m6, url: "/subCategory" },
    { title: "Rigging and Sail Improvements", img: m7, url: "/subCategory" },
    { title: "Safety Equipment Upgrades", img: m8, url: "/subCategory" },
  ],

  "Health & Fitness at Sea": [
    { title: "Safety Equipment Upgrades", img: m8, url: "/subCategory" },
    { title: "Solar and Wind Power Systems", img: m9, url: "/subCategory" },
    { title: "Water Makers and Desalinations", img: m10, url: "/subCategory" },
    { title: "Boat Restoration Projects", img: m2, url: "/subCategory" },
    { title: "DIY Boat Projects", img: m3, url: "/subCategory" },
  ],

  "Personal Stories & Interviews": [
    { title: "Interior Design and Organization", img: m6, url: "/subCategory" },
    { title: "Rigging and Sail Improvements", img: m7, url: "/subCategory" },
    { title: "Safety Equipment Upgrades", img: m8, url: "/subCategory" },
  ],

  "Sailing Basics": [
    { title: "Boat Restoration Projects", img: m2, url: "/subCategory" },
    { title: "DIY Boat Projects", img: m3, url: "/subCategory" },
    { title: "Dinghy and Tender Options", img: m4, url: "/subCategory" },
    { title: "Electronics and Navigations Upgrades", img: m5, url: "/subCategory" },
    { title: "Interior Design and Organization", img: m6, url: "/subCategory" },
    { title: "Rigging and Sail Improvements", img: m7, url: "/subCategory" },
    { title: "Safety Equipment Upgrades", img: m8, url: "/subCategory" },
  ],

  "Sailing Techniques": [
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
};

const Megamenu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Boat Upgrades");

  return (
    <div className="mega-menu-container">
      <h3>Category / Sub-Category</h3>
      <div className="mega-menu">
        <div className="mega-menu__left">
          <ul>
            {categories.map((cat) => (
              <li
                key={cat}
                className={activeCategory === cat ? "active" : ""}
                onMouseEnter={() => setActiveCategory(cat)}
              >
                {cat}
              </li>
            ))}
          </ul>
        </div>

        <div className="mega-menu__right">
          {subItems[activeCategory]?.map((item, index) => (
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

export default Megamenu;
