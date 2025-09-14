const dishes = [
  {
    id: 1,
    name: "Kadhai Paneer",
    description: "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    type: "Veg",
    image: "https://www.cookwithmanali.com/wp-content/uploads/2014/09/Kadai-Paneer.jpg",
    ingredients: [
      { name: "Paneer", qty: "200g", img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/paneer.jpg" },
      { name: "Onion", qty: "2 pcs", img: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Onion_on_White.JPG" },
      { name: "Capsicum", qty: "1 pc", img: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Bell_pepper_red.png" }
    ]
  },
  {
    id: 2,
    name: "Chicken Curry",
    description: "Tender chicken pieces cooked in flavorful curry.",
    type: "Non-Veg",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/chicken-curry-recipe.jpg",
    ingredients: [
      { name: "Chicken", qty: "500g", img: "https://www.shutterstock.com/image-photo/raw-chicken-pieces-260nw-1887871320.jpg" },
      { name: "Tomato", qty: "3 pcs", img: "https://upload.wikimedia.org/wikipedia/commons/8/89/Tomato_je.jpg" },
      { name: "Onion", qty: "2 pcs", img: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Onion_on_White.JPG" }
    ]
  },
  {
    id: 3,
    name: "Dal Makhni",
    description: "Creamy lentils cooked overnight with butter & spices.",
    type: "Veg",
    image: "https://www.vegrecipesofindia.com/wp-content/uploads/2019/05/dal-makhani-restaurant-style-1.jpg",
    ingredients: [
      { name: "Black Lentils", qty: "200g", img: "https://www.healthifyme.com/blog/wp-content/uploads/2022/09/shutterstock_1936717221-1.jpg" },
      { name: "Butter", qty: "50g", img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Butter_in_dish.jpg" }
    ]
  }
];

export default dishes;
