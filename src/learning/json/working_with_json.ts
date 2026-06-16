// src/learning/json/working_with_json.ts

import { CarsBlueprint } from "../objects/cars_blueprint.ts";

// * Vytvoření JSON String - pouze text, není objektový
const jsonString = `{
   "name": "John",
   "age": 30,
   "cars": {
      "car1": "Ford",
      "car2": "BMW",
      "car3": "Fiat"
   },
   "friends": ["Jane", "Tom", "Anna"]
}`;

// * Parse JSON textu do TS objektu
const jsobObject = JSON.parse(jsonString);

// * Přístup k JSON objektově
console.log("User name: " + jsobObject.name);
console.log("User age: " + jsobObject.age);
console.log("3. auto: " + jsobObject.cars.car3);
console.log("2. kamarád: " + jsobObject.friends[1]);

// * Vytvoření Object Literal a export do JSON
const computer = {
  name: "Petrův PC",
  processor: "Intel i7",
  RAM: "32GB",
  GraphicsCart: "GTX5070",
  DiscSpace: "2TB",
  Discs: ["C:", "D:"],
  Accessories: ["Mouse", "Monitor", "Keyboard"],
};

const computerJson = JSON.stringify(computer); // ? Převedení objektu do JSON
console.log(`JSON:\n${computerJson}`);

const computerStyledJson = JSON.stringify(computer, null, 2); // ? Převede objekt do JSON a naformátuje (2 - velikost odsazení na novém řádku)
console.log(`\nStyled JSON:\n${computerStyledJson}`);

const dieselCar = new CarsBlueprint(
  "Modrá",
  "Nevím, motor",
  "Diesel",
  "Ropák2",
);

console.log(JSON.stringify(dieselCar, null, 2));
