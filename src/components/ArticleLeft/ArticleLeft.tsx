import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { StaticImageData } from "next/image";

interface ArticleLeftProps {
  image: StaticImageData;
  title: string;
  category: string;
  excerpt: string;

  author: string;
  showArticlesdate?: boolean;
  showArticleLink?: boolean;
  showArticleCategory?: boolean;
  date: string;
  footerEnded?: boolean;
}

const ArticleLeft: React.FC<ArticleLeftProps> = ({
  image,
  title,
  category,
  excerpt,
  author,
  date 
}) => {
  return (
    <div className="article-left">
      <div className="article">
        <Link href="/category"  className="category">{category}</Link> 
        <Link href={"/article/" + title.toLowerCase().replace(/\s+/g, "-")} className="sideHeading">
          {title}
        </Link>
        <p>{excerpt}</p>
        <div className="meta">
          <span>
            {" "}
            {author} – {date}
          </span>
          <a href={"/article/" + title.toLowerCase().replace(/\s+/g, "-")}>See Article</a>
        </div>
      </div>

      <div className="image-article">
        <Image
          src={image}
          alt="Sailor"
          width={600} // Add a fixed width
          height={400} // Add a fixed height
          style={{ width: "100%", height: "auto" }} // Make it responsive
        />
      </div>
    </div>
  );
};

export default ArticleLeft;
