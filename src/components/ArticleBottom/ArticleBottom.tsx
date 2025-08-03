import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { StaticImageData } from "next/image";

interface ArticleBottomProps {
  image: StaticImageData | string;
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

const ArticleBottom: React.FC<ArticleBottomProps> = ({
  image,
  title,
  category,
  excerpt,  
  showArticleCategory = true,

}) => {
  return (
    <div className="article-bottom">
      <div className="card">
        {showArticleCategory && <Link href="/category"><span className="category">{category}</span></Link> }

        <Image
          src={image}
          alt={title}
          width={600} // Add a fixed width
          height={400} // Add a fixed height
          style={{ width: "100%", height: "160px" }} // Make it responsive
        />
        <Link href={"/article/" + title.toLowerCase().replace(/\s+/g, "-")} className="sideHeading">
          {title}
        </Link>
        <p>{excerpt}</p>
      </div>
    </div>
  );
};

export default ArticleBottom;
