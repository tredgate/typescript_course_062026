// src/learning/objects/cars.ts

import { CarsBlueprint } from "./cars_blueprint.ts";

const dieselCar = new CarsBlueprint("Červená", "1.6 TDI", "Diesel", "Ropák");
dieselCar.logCarProperties();

const gasCar = new CarsBlueprint("Modrá", "1.0 TSI", "Benzín", "Benzíňák");
gasCar.logCarProperties();
dieselCar.logCarProperties();

gasCar.color = "Šedá";
console.log(`Barva ${gasCar.carName} je: ${gasCar.color}`); // ? Šedá
console.log(`Barva ${dieselCar.carName} je: ${dieselCar.color}`); // ? Červená

const newCar = dieselCar; // ! Toto nevytváří duplikaci objektu dieselCar! Proměnná newCar pouze odkazuje na stejný objekt v paměti jako dieselCar
newCar.color = "Zelená"; // ! Mění i dieselCar
dieselCar.logCarProperties(); // ? Zelená barva

const electricCar = new CarsBlueprint(
  "Černá",
  "EV 160kW",
  "Elektřina",
  "Blesk",
);

electricCar.logCarProperties();

console.log(`Motor Ropáka: ${dieselCar.getEngineType()}`);

// dieselCar.engineType // ! Nelze použít private property mimo class.
// dieselCar.logDivider(); // ? Stejné jako engineType - privátní
