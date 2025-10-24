import { useState } from "react";

function Component() {
  const [foods, setFood] = useState(["apple", "Orange", "Banana"]);

  function handleAddFood(event) {
    const newFood = document.getElementById("foodinput").value;
    document.getElementById("foodinput").value = "";

    //setFood()[newFood];if we do this there will be a new array starting from the new value
    // setFood([...foods, newFood]);
    setFood((f) => [...f, newFood]);
  }
  function handleRemoveFood(index) {
    setFood(foods.filter((_, i) => i !== index));
    //_for ignored parameters
  }

  return (
    <div>
      <h2>list of food</h2>
      <ul>
        {foods.map((food, index) => (
          <li key={index} onClick={() => handleRemoveFood(index)}>
            {food}
          </li>
        ))}
      </ul>
      <input type="text" id="foodinput" placeholder="Enter Food name" />
      <button onClick={handleAddFood}>add food</button>
    </div>
  );
}
export default Component;
