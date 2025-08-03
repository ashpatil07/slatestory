import React from "react";
import Link from "next/link";
import Image from "next/image";
import { StaticImageData } from "next/image";

interface CategoryArticleProps {
  image: StaticImageData | string;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  showArticlesdate?: boolean;
  showArticleLink?: boolean;
  showArticleCategory?: boolean;
  date: number;
  footerEnded?: boolean;
}

const Article: React.FC<CategoryArticleProps> = ({
  image,
  title,
  category,
  excerpt,
  author,
  date,
  showArticlesdate = true,
  showArticleLink = true,
  showArticleCategory = true,
  footerEnded = true,
}) => {
  return (
    <div className="latest-article">
      <div className="latest-article__contented ">
        <div className="main-articles">
          <Image src={image} alt={title} />
          {showArticleCategory && <p className="category">{category}</p>}
          <Link href="/Category" className="sideHeading">
            {title}
          </Link>

          <p className="excerpt">{excerpt}</p>
          {footerEnded && (
            <div className="footerEnded">
              {showArticlesdate && <span>{`${author} - ${date}`}</span>}
              {showArticleLink && <Link href="">Read Article</Link>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Article;
