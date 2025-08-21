
function getCars() {
  return JSON.parse(localStorage.getItem("addedCars")) || [];
}

function saveCars(cars) {
  localStorage.setItem("addedCars", JSON.stringify(cars));
}

let cars = getCars();
let editIndex = null;

const form = document.getElementById("carForm");
const brandInput = document.getElementById("brand");
const modelInput = document.getElementById("model");
const priceInput = document.getElementById("price");
const yearInput = document.getElementById("year");
const imageInput = document.getElementById("imageFile");

const carList = document.getElementById("carList");

function renderCars() {
  carList.innerHTML = "";
  cars.forEach((car, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${car.brand} ${car.model}</strong> - ₹${car.price} (${car.year})
      <br>
      <img src="${car.images[0]}" alt="${car.model}" width="100">
      <br>
      <button class="editBtn">📝EDIT</button>
      <button class="deleteBtn">🗑️DELETE</button>
    `;

    li.querySelector(".editBtn").addEventListener("click", () => {
      editIndex = index;
      brandInput.value = car.brand;
      modelInput.value = car.model;
      priceInput.value = car.price;
      yearInput.value = car.year;
    });

    li.querySelector(".deleteBtn").addEventListener("click", () => {
      if (confirm("Are you sure you want to delete this car?")) {
        cars.splice(index, 1);
        saveCars(cars);
        renderCars();
      }
    });

    carList.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const file = imageInput.files[0];
  let imagePath = "";

  if (file) {
    imagePath = "images/" + file.name;
  } else if (editIndex !== null) {
    imagePath = cars[editIndex].images[0];
  } else {
    imagePath = "images/default.jpg";
  }

  const newCar = {
  id: editIndex !== null ? cars[editIndex].id : String(Date.now()), // string
  brand: brandInput.value,
  model: modelInput.value,
  price: parseInt(priceInput.value),
  year: parseInt(yearInput.value),
  images: [imagePath],
  description: "No description available",
  specs: {
    engine: "Unknown",
    horsepower: "Unknown",
    transmission: "Unknown",
    mileage: "Unknown"
  }
};

  if (editIndex !== null) {
    cars[editIndex] = newCar;
    editIndex = null;
  } else {
    cars.push(newCar);
  }

  saveCars(cars);
  renderCars();
  form.reset();
});

renderCars();


