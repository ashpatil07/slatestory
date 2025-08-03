import Link from "next/link";
import React from "react";
interface CategoryArticlesProps {
  image: string;
  title: string;
  articlesCount?: number | null;
  showArticlesCount?: boolean;
}
const CatergoryArticles: React.FC<CategoryArticlesProps> = ({
  image,
  title,
  articlesCount,
  showArticlesCount = true,
}) => {
  return (
    <div className="category-card">
      <Link href={`/subCategory?title=${title}`} className="category-card__link">        
      <div
        className="category-card__image"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="category-card__overlay">
          <h3 className="category-card__title">{title}</h3>
          {showArticlesCount && (
            <p className="category-card__meta">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="19"
                viewBox="0 0 17 19"
                fill="none"
              >
                <path
                  d="M1.375 7.91732C1.375 4.93194 1.375 3.43886 2.30283 2.51182C3.22987 1.58398 4.72296 1.58398 7.70833 1.58398H9.29167C12.277 1.58398 13.7701 1.58398 14.6972 2.51182C15.625 3.43886 15.625 4.93194 15.625 7.91732V11.084C15.625 14.0694 15.625 15.5624 14.6972 16.4895C13.7701 17.4173 12.277 17.4173 9.29167 17.4173H7.70833C4.72296 17.4173 3.22987 17.4173 2.30283 16.4895C1.375 15.5624 1.375 14.0694 1.375 11.084V7.91732Z"
                  stroke="white"
                  stroke-width="1.5"
                />
                <path
                  d="M5.33333 7.91797H11.6667M5.33333 11.0846H9.29167"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>{" "}
              {articlesCount} Article{articlesCount !== 1 && "s"}
            </p>
          )}
        </div>
      </div>
      </Link>
    </div>
  );
};

export default CatergoryArticles;
