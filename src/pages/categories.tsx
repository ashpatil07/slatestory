import React, { useEffect, useState } from "react";
import AdventureLibrary from "../components/AdventureLibrary/AdventureLibrary";
import advt from "../Assests/AdventureLibrary.jpg";
import CategoryCard from "../components/CategoryCard/CategoryCard";

import MustRead from "../Assests/MustRead.jpg";
import MustRead1 from "../Assests/MustRead1.jpg";
import MustRead2 from "../Assests/MustRead2.jpg";
import MustRead3 from "../Assests/MustRead3.jpg";
import MustRead4 from "../Assests/MustRead4.jpg";

const CategoriesPage = () => {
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
    <div className="latest_page">
      <AdventureLibrary
        title="Welcome to Nautical Nomad's Adventure Library!"
        backgroundImage={advt.src}
        categoryLabel="Category"
        subcategoryLabel=""
        paragraphs={[
          "Embark on a voyage of discovery as you navigate through our captivating categories tailored to passionate sailors and adventurous souls. Each category opens a portal to a world of maritime wonders, sharing valuable insights, tips, and tales to enhance your sailboat odyssey.",
          "Dive into the waves of wisdom and stories that await in each category. Embark on a journey of learning, inspiration, and connection with the global community of sailing enthusiasts. Your maritime adventure begins here, with Nautical Nomad as your trusted guide. Cast off and explore!",
        ]}
        subsubcategoryLabel=""
      />

      {isMobile ? (
        <div className="category-section">
          <div className="grid grid-cols-2">
            <CategoryCard
              image={MustRead.src}
              title={"Boat Upgrades"}
              articlesCount={28}
              description={
                "Discover innovative ideas to enhance your boat’s performance and comfort through modifications and enhancements."
              }
            />

            <CategoryCard
              image={MustRead1.src}
              title={"Cruising Routes"}
              articlesCount={43}
              description={
                "Explore captivating destinations and expertly planned routes for an unforgettable sailing adventure around the world."
              }
            />

            <CategoryCard
              image={MustRead2.src}
              title={"Entertainment & Hobbies"}
              articlesCount={16}
              description={
                "Dive into leisure activities, hobbies, and ways to stay entertained while sailing, ensuring a well-rounded voyage."
              }
            />



            <CategoryCard
              image={MustRead3.src}
              title={"Environmental Responsibility"}
              articlesCount={32}
              description={
                "Learn sustainable practices and eco-conscious methods to minimize your environmental impact while enjoying the open sea."
              }
            />



            <CategoryCard
              image={MustRead4.src}
              title={"Family Life at Boat"}
              articlesCount={32}
              description={
                "Navigate family dynamics, create cherished memories, and make the most of life on a boat with loved ones"
              }
            />
            <CategoryCard
              image={MustRead1.src}
              title={"Environmental Responsibility"}
              articlesCount={42}
              description={
                "Master the art of managing finances, budgeting effectively, and optimizing expenses for a smooth sailing experiences."
              }
            />


            <CategoryCard
              image={MustRead3.src}
              title={"Environmental Responsibility"}
              articlesCount={32}
              description={
                "Learn sustainable practices and eco-conscious methods to minimize your environmental impact while enjoying the open sea."
              }
            />


            <CategoryCard
              image={MustRead.src}
              title={"Boat Upgrades"}
              articlesCount={28}
              description={
                "Discover innovative ideas to enhance your boat’s performance and comfort through modifications and enhancements."
              }
            />

            <CategoryCard
              image={MustRead1.src}
              title={"Cruising Routes"}
              articlesCount={43}
              description={
                "Explore captivating destinations and expertly planned routes for an unforgettable sailing adventure around the world."
              }
            />

            <CategoryCard
              image={MustRead2.src}
              title={"Entertainment & Hobbies"}
              articlesCount={16}
              description={
                "Dive into leisure activities, hobbies, and ways to stay entertained while sailing, ensuring a well-rounded voyage."
              }
            />
          </div>
        </div>
      ) : (

        <div className="category-section">
          <div className="grid grid-cols-3 grid-rows-1">
            <CategoryCard
              image={MustRead.src}
              title={"Boat Upgrades"}
              articlesCount={28}
              description={
                "Discover innovative ideas to enhance your boat’s performance and comfort through modifications and enhancements."
              }
            />

            <CategoryCard
              image={MustRead1.src}
              title={"Cruising Routes"}
              articlesCount={43}
              description={
                "Explore captivating destinations and expertly planned routes for an unforgettable sailing adventure around the world."
              }
            />

            <CategoryCard
              image={MustRead2.src}
              title={"Entertainment & Hobbies"}
              articlesCount={16}
              description={
                "Dive into leisure activities, hobbies, and ways to stay entertained while sailing, ensuring a well-rounded voyage."
              }
            />
          </div>

          <div className="grid grid-cols-1 grid-rows-1 mt-2">
            <CategoryCard
              image={MustRead3.src}
              title={"Environmental Responsibility"}
              articlesCount={32}
              description={
                "Learn sustainable practices and eco-conscious methods to minimize your environmental impact while enjoying the open sea."
              }
            />
          </div>

          <div className="grid grid-cols-2 grid-rows-1 mt-2">
            <CategoryCard
              image={MustRead4.src}
              title={"Family Life at Boat"}
              articlesCount={32}
              description={
                "Navigate family dynamics, create cherished memories, and make the most of life on a boat with loved ones"
              }
            />
            <CategoryCard
              image={MustRead1.src}
              title={"Environmental Responsibility"}
              articlesCount={42}
              description={
                "Master the art of managing finances, budgeting effectively, and optimizing expenses for a smooth sailing experiencessssssssssss."
              }
            />
          </div>
          <div className="grid grid-cols-1 grid-rows-1 mt-2">
            <CategoryCard
              image={MustRead3.src}
              title={"Environmental Responsibility"}
              articlesCount={32}
              description={
                "Learn sustainable practices and eco-conscious methods to minimize your environmental impact while enjoying the open sea."
              }
            />
          </div>
          <div className="grid grid-cols-3 grid-rows-1 mt-2">
            <CategoryCard
              image={MustRead.src}
              title={"Boat Upgrades"}
              articlesCount={28}
              description={
                "Discover innovative ideas to enhance your boat’s performance and comfort through modifications and enhancements."
              }
            />

            <CategoryCard
              image={MustRead1.src}
              title={"Cruising Routes"}
              articlesCount={43}
              description={
                "Explore captivating destinations and expertly planned routes for an unforgettable sailing adventure around the world."
              }
            />

            <CategoryCard
              image={MustRead2.src}
              title={"Entertainment & Hobbies"}
              articlesCount={16}
              description={
                "Dive into leisure activities, hobbies, and ways to stay entertained while sailing, ensuring a well-rounded voyage."
              }
            />
          </div>
        </div>
      )}

      <div className="seprator mt-2"></div>

    </div>
  );
};

export default CategoriesPage;
