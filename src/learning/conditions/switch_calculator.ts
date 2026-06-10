// src/learning/conditions/switch_calculator.ts

const number1 = 18;
const number2 = 6;
const operation: string = "multiply";
let result: number;

switch (operation) {
  case "add":
    result = number1 + number2;
    break;
  case "subtract":
    result = number1 - number2;
    break;
  case "multiply":
    result = number1 * number2;
    break;
  case "divide":
    result = number1 / number2;
    break;
  default:
    throw new Error("Neplatná početní operace");
}

console.log(`Výsledek početní operace: ${operation} je: ${result}`);
