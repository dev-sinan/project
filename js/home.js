import { cars } from "./data.js";



let main = document.getElementById("featured");
cars.slice(0,4).map((car) => {
  let box = document.createElement("div");
  box.id = "box";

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
  p.textContent = car.price;
  
  
  img.setAttribute("src", car.images[0]);
  img.setAttribute("width", "550");
  img.setAttribute("height", "400px");

  box.appendChild(img);
  box.appendChild(h1);
  box.appendChild(exp);
  box.appendChild(p);
  main.appendChild(box);
});  
