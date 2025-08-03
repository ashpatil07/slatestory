import React, { useEffect, useState } from "react";
import Hero from "../components/Hero";
import ArticleFourColumn from "../components/ArticleFourColumn/ArticleFourColumn";
import LatestArticle from "../components/LatestArticle/LatestArticle";
import ExploreCategories from "../components/ExploreCategories.tsx/ExploreCategories";
import CategoryNav from "../components/CategoryNav/CategoryNav";
import PageHeading from "../components/PageHeading";

import MustRead0 from "../Assests/MustRead.jpg";
import MustRead1 from "../Assests/MustRead1.jpg";
import MustRead2 from "../Assests/MustRead2.jpg";
import MustRead3 from "../Assests/MustRead3.jpg";
import MustRead4 from "../Assests/MustRead4.jpg";
import ArticleWide from "../components/ArticleWide/ArticleWide";
import ArticleLeft from "../components/ArticleLeft/ArticleLeft";
import ArticleBottom from "../components/ArticleBottom/ArticleBottom";
import BeginnerGuide1 from "../Assests/BeginnerGuide1.jpg";
import BeginnerGuide2 from "../Assests/BeginnerGuide2.jpg";
import BeginnerGuide3 from "../Assests/BeginnerGuide3.jpg";
import BeginnerGuide4 from "../Assests/BeginnerGuide4.jpg";
const Home = () => {
  const [columnsClass, setColumnsClass] = useState('grid-cols-2');
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };

    // Initial check and add listener
    window.addEventListener('resize', handleResize);

    // Cleanup listener
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setColumnsClass('grid-cols-2');
      } else if (width >= 640 && width < 1024) {
        setColumnsClass('grid-cols-3');
      } else {
        setColumnsClass('grid-cols-4');
      }
    };

    updateColumns(); // Initial check
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  return (
    <>
      <Hero />
      <ArticleFourColumn />
      <div>
         <PageHeading title="Latest Article" linkTo="/topArticlePage" />
      </div>

      <LatestArticle />

      <div className="mt-2">
        <PageHeading title="Explore Categories" linkTo="/categories" />
        <ExploreCategories />
      </div>

      {/* <BeginnerGuide /> */}

      <div className="mt-2">
        <PageHeading title="Beginner Guide" linkTo="/beginnerGuidePage" />
        <div className={`grid ${columnsClass}`}>
          <ArticleBottom
            image={BeginnerGuide1}
            title={"How to Create a Travel Journal of Your Sailing Adventure"}
            category={"Cruising Routes"}
            excerpt={
              "Capture your sailing adventure in a meaningful way and create memories that last a lifetime with our guide to creating a travel journal."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide2}
            title={"The Impact of Climate Change on Marine Ecosystems"}
            category={"Cruising Routes"}
            excerpt={
              "Maintaining proper hatch covers is essential when sailing with your family. Our latest blog post provides a step-by-step guide on how to replace them."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide3}
            title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
            category={"Cruising Routes"}
            excerpt={
              "Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide4}
            title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
            category={"Cruising Routes"}
            excerpt={
              "Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
            }
            author={""}
            date={""}
          />
        </div>
      </div>

      <div className="mt-2">
        <PageHeading title="Must Read" linkTo="/mustRead" />

         <div className={`grid ${isMobile ? "grid-cols-1" : "grid-cols-2"}`}>
          <ArticleLeft
            image={MustRead0}
            title={
              "Coping With Seasickness: Tips and Tricks From Experienced Sailors"
            }
            category={"Boat Upgrades"}
            excerpt={
              "Discover effective ways to cope with seasickness, a common challenge for both novice and experienced sailors, and ensure a comfortable and enjoyable voyage."
            }
            author={"Tom Hill"}
            date={"31 July 2023"}
          />
          <ArticleLeft
            image={MustRead1}
            title={"Installing a New Water Heater on Your Boat"}
            category={"Boat Upgrades"}
            excerpt={
              "If you're planning on sailing with your family, a reliable source of hot water is a must-have. Learn how to install a water heater on your boat with our comprehensive guide."
            }
            author={"Tom Hill"}
            date={"31 July 2023"}
          />
        </div>

        <ArticleWide
          title="Installing a New Anchor Chain and Rode "
          category="Sailing Basic"
          excerpt="Ensuring a safe and reliable anchoring system is crucial for any sailing adventure. Learn how to install a new anchor chain and rode with practical advice and tips in our latest blog post."
          excerpt1="Embarking on a sailing adventure with your family is an exciting and fulfilling experience. One of the essential aspects of ensuring a safe and enjoyable journey is having a reliable anchoring system. In this article, we will discuss the process of installing a new anchor chain and rode, providing you with practical advice and tips to make this project a success."
          image={MustRead2}
          author="Tom Hill"
          date={2022}
          showArticlesdate={true}
          showArticleLink={true}
          showArticleCategory={true}
          footerEnded={true}
        />

        <ArticleWide
          title="How to Choose the Right Sailboat for Your Sailing Goals "
          category="Sailing Basic"
          excerpt="Maintaining a functional and efficient plumbing system is crucial for a comfortable and enjoyable sailing experience with your family. Learn how to upgrade your boat's plumbing system to ensure a safe and pleasant journey."
          excerpt1="Welcome to another informative article in our Boat Modifications and Upgrades section. Today, we will be discussing how to build a custom navigation station for your boat. A well-designed navigation station is essential for any sailor embarking on long journeys with their family. It provides a dedicated space for planning routes, monitoring weather, and managing communication system."
          image={MustRead3}
          author="Tom Hill"
          date={2022}
          showArticlesdate={true}
          showArticleLink={true}
          showArticleCategory={true}
          footerEnded={true}
        />

        <ArticleWide
          title="How to Choose the Right Sailboat for Your Sailing Goals "
          category="Sailing Basic"
          excerpt="Maintaining a functional and efficient plumbing system is crucial for a comfortable and enjoyable sailing experience with your family. Learn how to upgrade your boat's plumbing system to ensure a safe and pleasant journey."
          image={MustRead4}
          excerpt1="In this article, I will share my personal story of how sailing taught me to embrace uncertainty and the valuable lessons I learned from my sailing adventures. I hope that my experiences will inspire, educate, and support you as you embark on your own sailing journey."
          author="Tom Hill"
          date={2022}
          showArticlesdate={true}
          showArticleLink={true}
          showArticleCategory={true}
          footerEnded={true}
        />
      </div>
      {/* <MustRead /> */}
      <CategoryNav />
    </>
  );
};

export default Home;
