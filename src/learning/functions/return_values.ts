// src/learning/functions/return_values.ts

function generateUsername(prefix: string) {
  const randomNumber = Math.random() * 100_000;
  const roundRandomNumber = Math.round(randomNumber);
  const generatedUsername = prefix + "_" + roundRandomNumber;
  return generatedUsername; // ? Vrátí vygenerovaný username jako výsledek funkce
  // ! Klíčové slovo return ukončuje běh funkce, kód pod ním nebude proveden
  console.log("Toto nebude vypsáno");
}

const adminUser = generateUsername("admin");
const customerUser = generateUsername("customer");

console.log("Admin uživatel: " + adminUser);
console.log("Customer uživatel: " + customerUser);
