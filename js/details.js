

import { cars as defaultCars } from "./data.js";

// Get all cars: default + added from localStorage
function getCars() {
  const addedCars = JSON.parse(localStorage.getItem("addedCars")) || [];
  return [...defaultCars, addedCars];
 
}


const params = new URLSearchParams(window.location.search)
const carId = params.get("id");

const car = getCars().find(c => String(c.id) === carId);

const container = document.getElementById("carDetails");

if (car) {
  container.innerHTML = `
    <h2>${car.brand} ${car.model} (${car.year}) </h2>

    <div class="image-gallery" style="display:flex; gap:10px; overflow-x:auto; margin-bottom:20px;">
      ${car.images.map(img => `<img src="${img}" alt="${car.model}" style="width:250px; border-radius:8px;">`).join('')}
    </div>

    <p>${car.description}</p>

    <ul>
      <li><strong>Engine:</strong> ${car.specs.engine}</li>
      <li><strong>Horsepower:</strong> ${car.specs.horsepower}</li>
      <li><strong>Transmission:</strong> ${car.specs.transmission}</li>
      <li><strong>Mileage:</strong> ${car.specs.mileage}</li>
    </ul>

    <h3>₹${car.price.toLocaleString()}</h3>

    <button id="contactBtn">Contact Seller</button>
  `;

  // Contact seller button
  const contactBtn = document.getElementById("contactBtn");
  contactBtn.addEventListener("click", () => {
    alert(`You are contacting the seller for ${car.brand} ${car.model}.\nContact: ${car.contact || "Not provided"}`);
  });

} else {
  container.innerHTML = `<p>Car not found.</p>`;
}
