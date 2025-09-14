import React from "react";
import { useParams, Link } from "react-router-dom";
import { dishes } from "../data/dishes";

function IngredientDetail() {
  const { id } = useParams();
  const dish = dishes.find((d) => d.id.toString() === id);

  if (!dish) return <p>Dish not found</p>;

  return (
    <div>
      <h2>{dish.name}</h2>
      <p>{dish.description}</p>
      <h3>Ingredients</h3>
      <ul>
        <li>Paneer - 200g</li>
        <li>Onion - 2 pcs</li>
        <li>Capsicum - 1 pc</li>
        <li>Spices - as needed</li>
      </ul>

      <Link to="/">
        <button>Back</button>
      </Link>
    </div>
  );
}

export default IngredientDetail;
