import React from "react";
import Link from "next/link";

type PopularArticles = {
  title: string;
  category: string;
  description: string;
};
const PopularArticleCategory: PopularArticles[] = [
  {
    title: "Sailing the Coast of Maine: Hidden Gems",
    category: "Cruising Routes",
    description:
      "Discover the hidden gems along the breathtaking coast of Maine on a sailing adventure with your family, and experience the freedom and...",
  },
  {
    title: "Reefing and Unreefing in Strong Winds",
    category: "Sailing Technique",
    description:
      "Reefing and unreefing sails in strong winds is a crucial skill for safe and comfortable sailing, and this comprehensive guide provides everything you need to know to master it.",
  },

  {
    title: "How to Minimize Your Carbon Footprint While Sailing",
    category: "Eco-Friendly Practices",
    description:
      "Discover how to reduce your impact on the environment while sailing and protect the oceans you love.",
  },
  {
    title: "Choosing the Right Pet for Your Sailing Lifestyle",
    category: "Family Life At Boat",
    description:
      "Choosing the right pet for your sailing lifestyle is crucial for ensuring their safety, well-being, and compatibility with your boat and family.",
  },
];

const PopularArticle: React.FC = () => {
  return (
    <>
      <div className="popular">
        <h2>Popular Article</h2>
      </div>
      <div className="popular-article ">
        {PopularArticleCategory.map((cat, i) => (
          <div key={i} className="left">
            <Link href="/category" className="sideHeading" ><p className="category">{cat.category}</p></Link>
            <Link href={"/article/" + cat.title.toLowerCase().replace(/\s+/g, "-") } className="sideHeading" >{cat.title}</Link>
            <p className="description">{cat.description}</p>
            <Link href={"/article/" + cat.title.toLowerCase().replace(/\s+/g, "-") } className="read-link">
              Read Article
            </Link>
          </div>

        ))}
      </div >

    </>
  );
};

export default PopularArticle;
