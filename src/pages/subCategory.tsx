import React, { useEffect, useState } from "react";
import AdventureLibrary from "../components/AdventureLibrary/AdventureLibrary";
import PopularArticle from "../components/PopularArticle/PopularArticle";
import ArtilceList from "../Assests/artilceList.jpg";
import PageHeading from "../components/PageHeading";
import Article from "../components/Article/Article";

import A1 from "../Assests/A1.png";
import A2 from "../Assests/A2.png";
import A3 from "../Assests/A3.png";
import ImageCardSlider from "../components/ImageCardSlider/ImageCardSlider";
import ArticleWide from "../components/ArticleWide/ArticleWide";
const SubCategory = () => {
  const [isMobile, setIsMobile] = useState(false); // Default value

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };

    checkIsMobile(); // Initial check on mount

    window.addEventListener("resize", checkIsMobile);

    return () => {
      window.removeEventListener("resize", checkIsMobile);
    };
  }, []);
  return (
    <div className="latest_page">
      <AdventureLibrary
        title="Boat Restoration Projects"
        backgroundImage={ArtilceList.src}
        categoryLabel="Category"
        subcategoryLabel="/ Boat Modifications"
        paragraphs={[]}
        subsubcategoryLabel=" / Boat Restoration Projects"
      />

      <div className={` grid ${isMobile ? "grid-cols-1" : "grid-cols-2"}`}>
        <div className={`${isMobile ? "order_2" : "flexOne"}`}>
          <PopularArticle />
        </div>
        {isMobile ? (
          <>
            <PageHeading
              showLinkText={false}
              title="Top Categories"
              linkTo="/beginner"
            />

            <div>
              {isMobile ? (
                <Article
                  title="Choosing the Right Bottom Paint for Your Boat"
                  category=""
                  excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                  image={A1}
                  author=""
                  date={11}
                  showArticlesdate={false}
                  showArticleLink={false}
                  showArticleCategory={false}
                  footerEnded={false}
                />
              ) : (
                ""
              )}
            </div>
            <div className="grid grid-cols-2">
              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
              <Article
                title="Building a Custom Dodger and Bimini"
                category=""
                excerpt="Protect your family from the elements and enhance your sailing experience by building a custom dodger and bimini for your boat."
                image={A3}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />

              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />

              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
            </div>
          </>
        ) : (
          <div className="">
            <div className="grid grid-cols-3">
              <div className="row-span-2 col-span-2">
                <Article
                  title="Building a Custom Cockpit Enclosure"
                  category=""
                  excerpt="Create a comfortable living space on your boat with a custom cockpit enclosure. Protect yourself from the elements, increase your living space, and add privacy to your sailing adventures."
                  image={A2}
                  author=""
                  date={11}
                  showArticlesdate={false}
                  showArticleLink={false}
                  showArticleCategory={false}
                  footerEnded={false}
                />
              </div>
              <div>
                <Article
                  title="Building a Custom Dodger and Bimini"
                  category=""
                  excerpt="Protect your family from the elements and enhance your sailing experience by building a custom dodger and bimini for your boat."
                  image={A3}
                  author=""
                  date={11}
                  showArticlesdate={false}
                  showArticleLink={false}
                  showArticleCategory={false}
                  footerEnded={false}
                />

                <Article
                  title="Choosing the Right Bottom Paint for Your Boat"
                  category=""
                  excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                  image={A1}
                  author=""
                  date={11}
                  showArticlesdate={false}
                  showArticleLink={false}
                  showArticleCategory={false}
                  footerEnded={false}
                />
              </div>
            </div>

            <div className="grid grid-cols-3">
              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
            </div>

            <div className="grid grid-cols-3">
              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
              <Article
                title="Choosing the Right Bottom Paint for Your Boat"
                category=""
                excerpt="Discover how choosing the right bottom paint can protect your boat, improve performance, and extend its life, ensuring a successful sailing adventure with your family."
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
            </div>

            <div>
              <ArticleWide
                title="Upgrading Your Boat’s Plumbing System"
                category=""
                excerpt="Maintaining a functional and efficient plumbing system is crucial for a comfortable and enjoyable sailing experience with your family. Learn how to upgrade your boat's plumbing system to ensure a safe and pleasant journey."
                excerpt1=""
                image={A1}
                author=""
                date={11}
                showArticlesdate={false}
                showArticleLink={false}
                showArticleCategory={false}
                footerEnded={false}
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-2">
        <PageHeading
          showLinkText={false}
          title="Top Categories"
          linkTo="/beginner"
        />

        <ImageCardSlider />
      </div>

      <div className="seprator mt-2"></div>
    </div>
  );
};

export default SubCategory;
