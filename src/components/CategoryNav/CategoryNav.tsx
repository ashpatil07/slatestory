import React from "react";
import Link from "next/link";
const categories = [
  "Boat Upgrades",
  "Cruising Routes",
  "Entertainment & Hobbies",
  "Environmental Responsibility",
  "Family Life At Boat",
  "Finances & Budgeting",
  "Health & Fitness at Sea",
  "Personal Stories & Interviews",
  "Sailing Basics",
  "Sailing Techniques",
];

const CategoryNav = () => {
  return (
    <div className="category-nav">
      {categories.map((cat, index) => (
        <div key={index} className="category-item">
          <Link href=""> {cat}</Link>
        </div>
      ))}
    </div>
  );
};

export default CategoryNav;
