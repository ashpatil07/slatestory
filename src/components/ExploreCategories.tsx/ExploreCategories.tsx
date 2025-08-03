import React from "react";
import boatUpgrades from "../../Assests/explore-catergory.jpg";
import cruisingRoutes from "../../Assests/explore-catergory1.jpg";
import entertainment from "../../Assests/explore-catergory2.jpg";
import ecoFriendly from "../../Assests/explore-catergory3.jpg";
import familyLife from "../../Assests/explore-catergory4.jpg";
import finances from "../../Assests/explore-catergory5.jpg";
import health from "../../Assests/explore-catergory6.jpg";
import personalStories from "../../Assests/explore-catergory7.jpg";
import Link from "next/link";
const categories = [
  { id: 1, title: "Boat Upgrades", image: boatUpgrades },
  { id: 2, title: "Cruising Routes", image: cruisingRoutes },
  { id: 3, title: "Entertainment & Hobbies", image: entertainment },
  { id: 4, title: "Eco-Friendly Practices", image: ecoFriendly },
  { id: 5, title: "Family Life Aboard", image: familyLife },
  { id: 6, title: "Finances & Budgeting", image: finances },
  { id: 7, title: "Health & Fitness at Sea", image: health },
  { id: 8, title: "Personal Stories & Interviews", image: personalStories },
];

const ExploreCategories = () => {
  return (
    <section className="explore-categories">
    
      <div className="grid">
        {categories.map((category) => (
          <Link href="/category" key={category.id}>
            <div  className="category-card" style={{ backgroundImage: `url(${category.image.src})` }} >
              <div className="overlay">
                <h3>{category.title}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ExploreCategories;
