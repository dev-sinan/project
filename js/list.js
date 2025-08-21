
import { cars as defaultCars } from "./data.js";

function getCars() {
  const addedCars = JSON.parse(localStorage.getItem("addedCars")) || [];
  return [...defaultCars, ...addedCars]; // combine both
}

let main = document.getElementById("list-content");

function renderCars(list) {
  main.innerHTML = '';

  list.forEach((car) => {
    let box = document.createElement("div");
    box.id = "box";

    box.addEventListener("click", () => {
      window.location.href = `details.html?id=${car.id}`;
    });

    let img = document.createElement("img");
    let h1 = document.createElement("p");
    let exp = document.createElement("p");
    let p = document.createElement("p");

    p.className = "price";
    exp.className = "model";
    h1.className = "heading";
    img.className = "photos";

    h1.textContent = car.brand;
    exp.textContent = car.model;
    p.textContent = "₹" + car.price.toLocaleString();

    img.setAttribute("src", car.images[0]);
    img.setAttribute("width", "550");
    img.setAttribute("height", "400px");

    box.appendChild(img);
    box.appendChild(h1);
    box.appendChild(exp);
    box.appendChild(p);
    main.appendChild(box);
  });
}

const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");
const yearFilter = document.getElementById("yearFilter");
const search = document.getElementById("search");

function applyFilters() {
  const cars = getCars();
  const selectedBrand = brandFilter.value;
  const selectedPrice = priceFilter.value;
  const selectedYear = yearFilter.value;
  const searchText = search.value.toLowerCase();

  let filtered = cars
    .filter(car => selectedBrand === "all" || car.brand === selectedBrand)
    .filter(car => {
      if (selectedPrice === "all") return true;
      const [min, max] = selectedPrice.split("-").map(Number);
      return car.price >= min && car.price <= max;
    })
    .filter(car => {
      if (selectedYear === "all") return true;
      const [min, max] = selectedYear.split("-").map(Number);
      return car.year >= min && car.year <= max;
    })
    .filter(car => {
      if (!searchText) return true;
      return (
        car.brand.toLowerCase().includes(searchText) ||
        car.model.toLowerCase().includes(searchText) ||
        String(car.price).includes(searchText)
      );
    });

    

  renderCars(filtered);
}

priceFilter.addEventListener("change", applyFilters);
yearFilter.addEventListener("change", applyFilters);
search.addEventListener("input", applyFilters);
brandFilter.addEventListener("change", applyFilters);

renderCars(getCars());
