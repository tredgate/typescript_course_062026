// src/learning/lists/arrays.ts

const cities = ["Praha", "Brno", "Ostrava", "Olomouc"]; // ? Pole, které má 4 členy (string)

console.log(cities); // ? Vypíše celou array
console.log(cities[1]); // ? Vypíše 2. město

cities.push("Plzeň"); // ? Přidá prvek na konec array
cities.push("Prostějov");
console.log(cities); // ? Vypíše celou array

// * === Array typová anotace ===

let years: number[]; // ? Nastaví typ na pole čísel
let months: Array<number>; // ? Alternativní nastavení typu
years = [1990, 1999, 2020];
months = [1, 2, 5];

// * === Cyklení arrays pomocí for ===

for (let i = 0; i < cities.length; i++) {
  console.log("Město: " + cities[i]);
}
