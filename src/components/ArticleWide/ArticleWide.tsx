import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { StaticImageData } from "next/image";


interface ArticleWideProps {
  image: StaticImageData | string;
  title: string;
  category: string;
  excerpt: string;
  excerpt1: string;
  author: string;
  showArticlesdate?: boolean;
  showArticleLink?: boolean;
  showArticleCategory?: boolean;
  date: number;
  footerEnded?: boolean;
  className?: string;
}

const ArticleWide: React.FC<ArticleWideProps> = ({
  className,
  image,
  title,
  category,
  excerpt,
  excerpt1,
  author,
  date,
  showArticlesdate = true,
  showArticleLink = true,
  showArticleCategory = true,
  footerEnded = true,
}) => {
  return (
    <div className="article-wide">
      <div className="image">
        <Image
          src={image}
          alt={title}
          width={600} // Add a fixed width
          height={400} // Add a fixed height
          style={{ width: "100%", height: "auto" }} // Make it responsive
        />
      </div>
      <div className="content">
        {showArticleCategory && <Link href="/category"><span className="category">{category}</span></Link>}
        <Link href={"/article/" + title.toLowerCase().replace(/\s+/g, "-")} className="sideHeading">
          {title}
        </Link>
        <p>{excerpt}</p>
        {footerEnded && (
          <>
            <p>{excerpt1}</p>
            <div className={`meta ${className}`}>
              {showArticlesdate && (
                <span>
                  {" "}
                  {author} – {date}
                </span>
              )}
              {showArticleLink && <Link href={"/article/" + title.toLowerCase().replace(/\s+/g, "-")}>See Article</Link>}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ArticleWide;
