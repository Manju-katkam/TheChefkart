import React, { useState } from "react";
import "./App.css";

const dishes = [
  {
    id: 1,
    category: "Starter",
    name: "Kadhai Paneer",
    description: "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    image: "https://www.vegrecipesofindia.com/wp-content/uploads/2013/09/kadai-paneer-recipe-1.jpg"
  },
  {
    id: 2,
    category: "Main Course",
    name: "Chicken Curry",
    description: "Tender chicken pieces cooked in flavorful curry.",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/chicken-curry-recipe.jpg"
  },
  {
    id: 3,
    category: "Main Course",
    name: "Cilli Chicken",
    description: "Tender chicken pieces cooked in flavorful curry.",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/chicken-curry-recipe.jpg"
  },
  {
    id: 4,
    category: "Main Course",
    name: "Dal Makhani",
    description: "Creamy lentils cooked overnight with butter & spices.",
    image: "https://www.vegrecipesofindia.com/wp-content/uploads/2021/05/dal-makhani-3.jpg"
  }
];

const categories = ["Starter", "Main Course", "Dessert", "Sides"];

function App() {
  const [activeTab, setActiveTab] = useState("Starter");

  return (
    <div>
      <h1 className="header">Chefkart</h1>

      {/* Tabs */}
      <div className="tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tab ${activeTab === cat ? "active" : ""}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="cards-container">
        {dishes
          .filter((dish) => dish.category === activeTab)
          .map((dish) => (
            <div key={dish.id} className="card">
              <img src={dish.image} alt={dish.name} />
              <div className="card-content">
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
                <div className="buttons">
                  <button className="add-btn">Add</button>
                  <button className="ing-btn">Ingredients</button>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;
