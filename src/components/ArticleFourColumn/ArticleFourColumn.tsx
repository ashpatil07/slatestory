import React from "react";
import Link from "next/link";
type Article = {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
};

const articles: Article[] = [
  {
    id: 1,
    category: "Cruising Routes",
    title: "Sailing the Coast of Maine: Hidden Gems",
    excerpt:
      "Discover the hidden gems along the breathtaking coast of Maine on a sailing adventure with your family...",
    author: "Tom Hill",
    date: "31 July 2023",
  },
  {
    id: 2,
    category: "Sailing Technique",
    title: "Reefing and Unreefing in Strong Winds",
    excerpt:
      "Reefing and unreefing sails in strong winds is a crucial skill for safe and comfortable sailing...",
    author: "Tom Hill",
    date: "31 July 2023",
  },
  {
    id: 3,
    category: "Eco-Friendly Practices",
    title: "How to Minimize Your Carbon Footprint While Sailing",
    excerpt:
      "Discover how to reduce your impact on the environment while sailing and protect the oceans you love.",
    author: "Tom Hill",
    date: "31 July 2023",
  },
  {
    id: 4,
    category: "Family Life At Boat",
    title: "Choosing the Right Pet for Your Sailing Lifestyle",
    excerpt:
      "Choosing the right pet for your sailing lifestyle is crucial for ensuring their safety and compatibility...",
    author: "Tom Hill",
    date: "31 July 2023",
  },
];

const ArticleFourColumn: React.FC = () => {
  return (
    <div className="article-grid grid-cols-4">
      {articles.map((article) => (
        <div className="article-card" key={article.id}>
          <Link href={"/category"} ><p className="article-card__category">{article.category}</p></Link>

          <Link href={"article/" + article.title.toLowerCase().replace(/\s+/g, "-")} className="article-card__title">{article.title}</Link>

          <p className="article-card__excerpt">{article.excerpt}</p>
          <div className="article-card__footerEnd">
            <span>{`${article.author} - ${article.date}`}</span>
            <Link href={"article/" + article.title.toLowerCase().replace(/\s+/g, "-") } className="article-card__link">
              Read Article
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ArticleFourColumn;
