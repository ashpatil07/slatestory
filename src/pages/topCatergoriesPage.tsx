import React from "react";
import CatergoryArticles from "../components/CatergoryArticles/CatergoryArticles";
import PageHeading from "../components/PageHeading";
import cruisingRoutes from "../Assests/explore-catergory1.jpg";
import cruisingRoutes1 from "../Assests/explore-catergory7.jpg";
import la3 from "../Assests/lt3.jpg";
import la2 from "../Assests/lt2.jpg";
import ImageCardSlider from "../components/ImageCardSlider/ImageCardSlider";
import CategoryNav from "../components/CategoryNav/CategoryNav";

const TopCatergoriesPage = () => {
  return (
    <>
      <div className="heading-main mt-2">
        <h2>list of the top category our user like too read</h2>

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
      <div className="latest_page mt-2">
        <PageHeading title="Explore Categories" linkTo="/beginner" />

        <div className=" ">
          <div className="grid grid-cols-2">
            <CatergoryArticles
              title="Destinations And Cruising Routes"
              image={cruisingRoutes.src}
              articlesCount={null}
              showArticlesCount={false}
            />
            <CatergoryArticles
              title="Entertainment and Hobbies"
              image={la2.src}
              articlesCount={null}
              showArticlesCount={false}
            />
          </div>
          <div className="mt-2 grid grid-cols-2">
            <CatergoryArticles
              title="Environmental Responsibility"
              image={la3.src}
              articlesCount={null}
              showArticlesCount={false}
            />
            <CatergoryArticles
              title="Family Life on a Boat"
              image={cruisingRoutes1.src}
              articlesCount={null}
              showArticlesCount={false}
            />
          </div>
        </div>
        <div className="mt-2">
          <PageHeading
            showLinkText={false}
            title="Top Categories"
            linkTo="/beginner"
          />
          <ImageCardSlider />
        </div>
        <CategoryNav />
      </div>
    </>
  );
};

export default TopCatergoriesPage;
