import React from "react";
import DishCard from "./DishCard";

function DishList({ dishes, selectedDishes, toggleDish }) {
  if (dishes.length === 0) return <p>No dishes found.</p>;

  return (
    <div className="dish-list">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.some((d) => d.id === dish.id)}
          toggleDish={toggleDish}
        />
      ))}
    </div>
  );
}

export default DishList;
