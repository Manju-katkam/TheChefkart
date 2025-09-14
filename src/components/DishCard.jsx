import React from "react";

const DishCard = ({ dish, onAdd, onRemove, selected, onShowIngredients }) => {
  return (
    <div className="dish-card">
      <img src={dish.image} alt={dish.name} className="dish-img" />

      <div className="dish-info">
        <h3>{dish.name}</h3>
        <p>{dish.description}</p>

        <div className="dish-actions">
          {selected ? (
            <button className="remove-btn" onClick={() => onRemove(dish)}>
              Remove
            </button>
          ) : (
            <button className="add-btn" onClick={() => onAdd(dish)}>
              Add
            </button>
          )}
          <button
            className="ingredient-btn"
            onClick={() => onShowIngredients(dish)}
          >
            Ingredients
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
