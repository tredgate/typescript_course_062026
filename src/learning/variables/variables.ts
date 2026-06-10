// src/learning/variables/variables.ts
let firstName = "Petr"; // ? Deklarace a inicializace proměnné.
let lastName; // ? Pouze deklarace - hodnota je undefined
lastName = "Fifka"; // ? Inicializace proměnné

console.log(firstName);
console.log(firstName + " " + lastName);

firstName = "Alžběta"; // ? Reinicializace

console.log(firstName);

firstName = "Pepa";
console.log(firstName);

// * === Promměnná let ===
let city = "Olomouc";
// let city = "Praha"; // ! Nelze, protože proměnná city je již deklarovaná.

{
  let state = "Czechia"; // ? Proměnná state existuje jen v tomto bloku kódu {}
  console.log(state);
  console.log(city); // * Je možné, proměnná vstupuje do bloku
}

// console.log(state); // ! Nelze, proměnná state mimo blok kódu neexistuje

city = "Brno"; // ! reinicializace - povoleno u let

// * === Proměnná var ===
// ! Proměnná var je zastaralá, v nových programech bychom ji neměli používat

var continent = "Evropa";
var continent = "Jižní Amerika"; // ? U var lze redeklarovat - riziko přepsání proměnné

{
  var car = "Škoda"; // ? var se deklaruje pro modul (soubor)
  console.log(car);
}
console.log(car); // ! Existuje i mimo blok

// * === Proměnná const ===

const element = "Gold";
// element = "Silver"; // ! Nelze reinicializovat const: Cannot assign to 'element' because it is a constant.ts(2588)

// const username; // ! Nelze: const musím vždy inializovat při deklaraci: 'const' declarations must be initialized.ts(1155)

{
  const building = "Office";
  console.log(building);
}
// console.log(building); // ! Nelze, building existuje jen v bloku
// const element = "Iron"; // ! Nelze redeklarovat const
