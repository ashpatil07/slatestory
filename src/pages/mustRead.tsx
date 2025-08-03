import React from "react";
import PageHeading from "../components/PageHeading";
import ArticleRight from "../components/ArticleRight/ArticleRight";
import ra1 from "../Assests/ra1.jpg";
import ra2 from "../Assests/ra1.jpg";
import ra3 from "../Assests/ra3.jpg";
import ra4 from "../Assests/ra4.jpg";
import ImageCardSlider from "../components/ImageCardSlider/ImageCardSlider";
import CategoryNav from "../components/CategoryNav/CategoryNav";
const MustRead = () => {
  return (
    <>
      <div className="heading-main mt-2">
        <h2>Navigate Your Sailing Journey with Nautical Nomad&apos;s</h2>

        <p>
          Welcome to our curated collection of must-read articles designed to
          guide both seasoned sailors and curious minds exploring the world of
          sailing. Whether you&apos;re a seasoned mariner seeking to enhance
          your maritime knowledge or an adventurer intrigued by the allure of
          life on the open seas, our Must-Read page is your compass to embark on
          an enriching voyage.
        </p>

        <p>
          Discover a treasure trove of insightful articles that cover a wide
          spectrum of topics, from mastering essential sailing techniques and
          navigating maritime challenges, to embracing the unique lifestyle of a
          seafarer. Our meticulously curated selection ensures you gain a
          comprehensive understanding of sailing fundamentals and beyond.
          Explore the pages that have been carefully handpicked to be your
          foundational resource, providing you with the knowledge and
          inspiration to set sail confidently into the realms of the oceanic
          world.
        </p>
      </div>
      <div className="mt-2">
        <PageHeading
          showLinkText={true}
          title="Must Read!"
          linkTo="/MustRead"
        />

        <div className="grid grid-cols-2 grid-rows-5 ">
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
        </div>

        <div className="mt-2">
          <PageHeading
            showLinkText={true}
            title="Top Categories"
            linkTo="/TopCategories"
          />

          <ImageCardSlider />
        </div>
      </div>

      <CategoryNav />
    </>
  );
};

export default MustRead;
