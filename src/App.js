import React, { useState } from "react";

function FavoriteFoods() {
  const foods = ["Pizza", "Burger", "Biryani", "Ice Cream", "Pasta"];

  const [message, setMessage] = useState(
    "Select a food that you love!"
  );

  const handleClick = (food) => {
    setMessage(`I love ${food}!`);
  };

  return (
    <div>
      <h2>My Favorite Foods</h2>

      <ul>
        {foods.map((food, index) => (
          <li key={index}>
            {food}
            <button
              onClick={() => handleClick(food)}
              style={{ marginLeft: "10px" }}
            >
              Love It
            </button>
          </li>
        ))}
      </ul>

      <h3>{message}</h3>
    </div>
  );
}

export default FavoriteFoods;