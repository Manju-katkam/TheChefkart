import React from "react";
import "./IngredientModal.css";

const IngredientModal = ({ dish, onClose }) => {
  if (!dish) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{dish.name} - Ingredients</h2>
        <ul className="ingredient-list">
          {dish.ingredients.map((ing, idx) => (
            <li key={idx} className="ingredient-item">
              <img src={ing.img} alt={ing.name} className="ingredient-img" />
              <span>{ing.name} ({ing.qty})</span>
            </li>
          ))}
        </ul>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default IngredientModal;
