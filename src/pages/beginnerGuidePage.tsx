import React from "react";
import PageHeading from "../components/PageHeading";
import ArticleWide from "../components/ArticleWide/ArticleWide";
import A1 from "../Assests/A1.png";
import ImageCardSlider from "../components/ImageCardSlider/ImageCardSlider";
import CategoryNav from "../components/CategoryNav/CategoryNav";
const BeginnerGuidePage = () => {
  return (
    <>
      <div className="heading-main mt-2">
        <h2>See the walkthrough to get you sail across the sea</h2>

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
          showLinkText={false}
          title="Beginner Guide"
          linkTo="/MustRead"
        />
        <ArticleWide
          title="How to Choose the Right Sailboat for Your Sailing Goals "
          category="Sailing Basic"
          excerpt="Maintaining a functional and efficient plumbing system is crucial for a comfortable and enjoyable sailing experience with your family. Learn how to upgrade your boat's plumbing system to ensure a safe and pleasant journey."
          image={A1.src}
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
         image={A1.src}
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
          image={A1.src}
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
         image={A1.src}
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
         image={A1.src}
          excerpt1=""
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
          showLinkText={false}
          title="Top Categories"
          linkTo="/TopCategories"
        />

        <ImageCardSlider />
      </div>
        <CategoryNav />
 
    </>
  );
};

export default BeginnerGuidePage;
