import React from "react";
import Link from "next/link";
import type { StaticImageData } from "next/image";

import Image from "next/image";
interface ArticleRightProps {
  image: StaticImageData | string;
  title: string;
  category: string;
  excerpt: string;
  className: string;
  author: string;
  showArticlesdate?: boolean;
  showArticleLink?: boolean;
  showArticleCategory?: boolean;
  date: string;
  footerEnded?: boolean;
}

const ArticleRight: React.FC<ArticleRightProps> = ({
  className,
  image,
  title,
  category,
  excerpt,
  author,
  date  
}) => {
  return (
    <div className="article-left">
      <div className="image-article">
        <Image src={image} alt="Sailor" />
      </div>
      <div className="article">
        <span className="category">{category}</span>
        <Link href="/Category" className="sideHeading">
          {title}
        </Link>
        <p>{excerpt}</p>
        <div className={`meta ${className}`}>
          <span>
            {" "}
            {author} – {date}
          </span>
          <Link href="/Article">See Article</Link>
        </div>
      </div>
    </div>
  );
};

export default ArticleRight;
