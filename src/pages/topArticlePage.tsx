import React, { useEffect, useState } from "react";
import PageHeading from "../components/PageHeading";
import ArticleBottom from "../components/ArticleBottom/ArticleBottom";
import BeginnerGuide1 from "../Assests/BeginnerGuide1.jpg";
import BeginnerGuide2 from "../Assests/BeginnerGuide2.jpg";
import BeginnerGuide3 from "../Assests/BeginnerGuide3.jpg";
import BeginnerGuide4 from "../Assests/BeginnerGuide4.jpg";
import ImageCardSlider from "../components/ImageCardSlider/ImageCardSlider";
import CategoryNav from "../components/CategoryNav/CategoryNav";
const TopArticlePage = () => {
   const [isMobile, setIsMobile] = useState(false); // Default value
     
       useEffect(() => {
         const checkIsMobile = () => {
           setIsMobile(window.innerWidth < 640);
         };
     
         checkIsMobile(); // Initial check on mount
     
         window.addEventListener('resize', checkIsMobile);
     
         return () => {
           window.removeEventListener('resize', checkIsMobile);
         };
       }, []);
  return (
    <>
      <div className="heading-main mt-2">
        <h2>list of the top article you can found</h2>

        <p>
          Embark on a voyage of discovery as you navigate through our
          captivating categories tailored to passionate sailors and adventurous
          souls. Each category opens a portal to a world of maritime wonders,
          sharing valuable insights, tips, and tales to enhance your sailboat
          odyssey.
        </p>

        <p>
          Dive into the waves of wisdom and stories that await in each category.
          Embark on a journey of learning, inspiration, and connection with the
          global community of sailing enthusiasts. Your maritime adventure
          begins here, with Nautical Nomad as your trusted guide. Cast off and
          explore!
        </p>
      </div>
      <div className="mt-2">
        <PageHeading
          showLinkText={true}
          title="Top Article"
          linkTo="/TopArticle"
        />
        <div className={` grid  ${isMobile ? "grid-cols-2" : "grid-cols-3 grid-rows-4"}`}>

          <ArticleBottom
            image={BeginnerGuide1.src}
            title={"How to Create a Travel Journal of Your Sailing Adventure"}
            category={"Cruising Routes"}
            excerpt={
              "Capture your sailing adventure in a meaningful way and create memories that last a lifetime with our guide to creating a travel journal."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide2.src}
            title={"The Impact of Climate Change on Marine Ecosystems"}
            category={"Cruising Routes"}
            excerpt={
              "Maintaining proper hatch covers is essential when sailing with your family. Our latest blog post provides a step-by-step guide on how to replace them."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide3.src}
            title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
            category={"Cruising Routes"}
            excerpt={
              "Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide4.src}
            title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
            category={"Cruising Routes"}
            excerpt={
              "Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide1.src}
            title={"How to Create a Travel Journal of Your Sailing Adventure"}
            category={"Cruising Routes"}
            excerpt={
              "Capture your sailing adventure in a meaningful way and create memories that last a lifetime with our guide to creating a travel journal."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide2.src}
            title={"The Impact of Climate Change on Marine Ecosystems"}
            category={"Cruising Routes"}
            excerpt={
              "Maintaining proper hatch covers is essential when sailing with your family. Our latest blog post provides a step-by-step guide on how to replace them."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide3.src}
            title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
            category={"Cruising Routes"}
            excerpt={
              "Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide4.src}
            title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
            category={"Cruising Routes"}
            excerpt={
              "Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide1.src}
            title={"How to Create a Travel Journal of Your Sailing Adventure"}
            category={"Cruising Routes"}
            excerpt={
              "Capture your sailing adventure in a meaningful way and create memories that last a lifetime with our guide to creating a travel journal."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide2.src}
            title={"The Impact of Climate Change on Marine Ecosystems"}
            category={"Cruising Routes"}
            excerpt={
              "Maintaining proper hatch covers is essential when sailing with your family. Our latest blog post provides a step-by-step guide on how to replace them."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide3.src}
            title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
            category={"Cruising Routes"}
            excerpt={
              "Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
            }
            author={""}
            date={""}
          />
          <ArticleBottom
            image={BeginnerGuide4.src}
            title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
            category={"Cruising Routes"}
            excerpt={
              "Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
            }
            author={""}
            date={""}
          />
        </div>
        <div className="mt-2">
          <PageHeading
            showLinkText={false}
            title="Top Categories"
            linkTo="/TopCategories"
          />

          <ImageCardSlider />
        </div>

        <CategoryNav />
      </div>
    </>
  );
};

export default TopArticlePage;
