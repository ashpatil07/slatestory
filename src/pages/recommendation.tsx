import React, { useEffect, useState } from "react";
import PageHeading from "../components/PageHeading";
import ArticleWide from "../components/ArticleWide/ArticleWide";
import A1 from "../Assests/A1.png";
import ra1 from "../Assests/ra1.jpg";
import ra2 from "../Assests/ra1.jpg";
import ra3 from "../Assests/ra3.jpg";
import ra4 from "../Assests/ra4.jpg";
import ArticleRight from "../components/ArticleRight/ArticleRight";
import ArticleBottom from "../components/ArticleBottom/ArticleBottom";
import BeginnerGuide1 from "../Assests/BeginnerGuide1.jpg";
import BeginnerGuide2 from "../Assests/BeginnerGuide2.jpg";
import BeginnerGuide3 from "../Assests/BeginnerGuide3.jpg";
import ImageCardSlider from "../components/ImageCardSlider/ImageCardSlider";
const Recommendation = () => {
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
    <>
      <div className="heading-main mt-2">
        <h2>Nautical Nomad&apos;s Recommended Articles</h2>

        <p>
          Welcome to the hand-picked collection of Nautical Nomad – your compass
          for sailing the rich seas of seafaring wisdom and maritime
          exploration. Our &quot;Recommendations&quot; page has been carefully
          designed to be your gateway, guiding seasoned sailors and curious
          adventurers alike to a treasure trove of articles designed to ignite
          the spirit of the sea.
        </p>

        <p>
          For seafarers, both seasoned and aspiring, this corner of our digital
          harbor offers an experience charted course. Dive into foundational
          articles that reveal advanced sailing techniques, decode complex
          methods of navigation, and learn about the weather patterns that
          influence nautical travel. Discover the insights to maintain and
          improve your ship, ensuring every voyage is a seamless and enriching
          experience. Beyond the practicals, immerse yourself in engaging
          narratives and personal interviews that encapsulate the essence of
          life on the waves.
        </p>

        <p>
          Even if you haven&apos;t unfurled your own sails, this curated
          collection invites you to explore the captivating world of sailing.
          Traverse cruising routes that promise stunning views and discover
          stories of maritime legends. Gain insight into sustainable practices
          that respect the sea, while uncovering the financial and logistical
          intricacies of sailing life. Whether you are an experienced sailor or
          a curious traveler, our &quot;Recommended Articles&quot; promise a
          journey of discovery and inspiration. Embark on this journey, guided
          by the ripples of curiosity, and allow the Nautical Nomad to unfold
          the wonders of sailing before you.
        </p>
      </div>
      <div className="mt-2">
        <PageHeading
          showLinkText={true}
          title="Must Read!"
          linkTo="/MustRead"
        />
        <div className="grid grid-cols-2 grid-rows-2 ">
          <ArticleRight
            image={ra1}
            title={
              "Coping With Seasickness: Tips and Tricks From Experienced Sailors"
            }
            category={"Boat Upgrades"}
            excerpt={
              "Discover effective ways to cope with seasickness, a common challenge for both novice and experienced sailors, and ensure a comfortable and enjoyable voyage."
            }
            author={"Tom Hill"}
            date={"31 July 2023"}
            className="space-between flex-row"
          />
          <ArticleRight
            image={ra2}
            title={"Installing a New Water Heater on Your Boat"}
            category={"Boat Upgrades"}
            excerpt={
              "If you're planning on sailing with your family, a reliable source of hot water is a must-have. Learn how to install a water heater on your boat with our comprehensive guide."
            }
            author={"Tom Hill"}
            date={"31 July 2023"}
            className="space-between flex-row"
          />

          <ArticleRight
            image={ra3}
            title={"Installing a New Water Heater on Your Boat"}
            category={"Boat Upgrades"}
            excerpt={
              "If you're planning on sailing with your family, a reliable source of hot water is a must-have. Learn how to install a water heater on your boat with our comprehensive guide."
            }
            author={"Tom Hill"}
            date={"31 July 2023"}
            className="space-between flex-row"
          />

          <ArticleRight
            image={ra4}
            title={"Installing a New Water Heater on Your Boat"}
            category={"Boat Upgrades"}
            excerpt={
              "If you're planning on sailing with your family, a reliable source of hot water is a must-have. Learn how to install a water heater on your boat with our comprehensive guide."
            }
            author={"Tom Hill"}
            date={"31 July 2023"}
            className="space-between flex-row"
          />
        </div>
      </div>
      <div className="mt-2">
        <PageHeading
          showLinkText={true}
          title="Beginner Guide"
          linkTo="/beginner"
        />
        <ArticleWide
          title="How to Choose the Right Sailboat for Your Sailing Goals "
          category="Sailing Basic"
          excerpt="Maintaining a functional and efficient plumbing system is crucial for a comfortable and enjoyable sailing experience with your family. Learn how to upgrade your boat's plumbing system to ensure a safe and pleasant journey."
          image={A1}
          excerpt1=""
          author="Tom Hill"
          date={2022}
          showArticlesdate={true}
          showArticleLink={true}
          showArticleCategory={true}
          footerEnded={true}
          className="space-between flex-row"
        />

        <ArticleWide
          title="How to Choose the Right Sailboat for Your Sailing Goals "
          category="Sailing Basic"
          excerpt="Maintaining a functional and efficient plumbing system is crucial for a comfortable and enjoyable sailing experience with your family. Learn how to upgrade your boat's plumbing system to ensure a safe and pleasant journey."
          image={A1}
          excerpt1=""
          author="Tom Hill"
          date={2022}
          showArticlesdate={true}
          showArticleLink={true}
          showArticleCategory={true}
          footerEnded={true}
          className="space-between flex-row"
        />

        <ArticleWide
          title="How to Choose the Right Sailboat for Your Sailing Goals "
          category="Sailing Basic"
          excerpt="Maintaining a functional and efficient plumbing system is crucial for a comfortable and enjoyable sailing experience with your family. Learn how to upgrade your boat's plumbing system to ensure a safe and pleasant journey."
          image={A1}
          excerpt1=""
          author="Tom Hill"
          date={2022}
          showArticlesdate={true}
          showArticleLink={true}
          showArticleCategory={true}
          footerEnded={true}
          className="space-between flex-row"
        />

        <ArticleWide
          title="How to Choose the Right Sailboat for Your Sailing Goals "
          category="Sailing Basic"
          excerpt="Maintaining a functional and efficient plumbing system is crucial for a comfortable and enjoyable sailing experience with your family. Learn how to upgrade your boat's plumbing system to ensure a safe and pleasant journey."
          excerpt1=""
          image={A1}
          author="Tom Hill"
          date={2022}
          showArticlesdate={true}
          showArticleLink={true}
          showArticleCategory={true}
          footerEnded={true}
          className="space-between flex-row"
        />
      </div>
      <div className="mt-2">
        <PageHeading
          showLinkText={true}
          title="Top Article"
          linkTo="/Top Articler"
        />

        <div
          className={` grid contact-page ${
            isMobile ? "grid-cols-1" : "grid-cols-3"
          }`}
        >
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
        </div>
      </div>

      <div className="mt-2">
        <PageHeading
          showLinkText={true}
          title="Top Categories"
          linkTo="/TopCategories"
        />

        <ImageCardSlider />
      </div>

      <div className="seprator mt-2"></div>
    </>
  );
};

export default Recommendation;
