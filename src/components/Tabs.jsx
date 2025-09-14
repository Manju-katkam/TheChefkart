import React from "react";

const categories = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

function Tabs({ selectedCategory, setSelectedCategory, dishes, selectedDishes }) {
  const countByCategory = (category) =>
    selectedDishes.filter((dish) => dish.mealType === category).length;

  return (
    <div className="tabs">
      {categories.map((cat) => (
        <button
          key={cat}
          className={selectedCategory === cat ? "active" : ""}
          onClick={() => setSelectedCategory(cat)}
        >
          {cat} ({countByCategory(cat)})
        </button>
      ))}
    </div>
  );
}

export default Tabs;
