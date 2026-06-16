// src/learning/objects/static_methods.ts

class Validator {
  text: string;

  constructor(text: string) {
    this.text = text;
  }

  // Instanční metoda – kontrola délky konkrétního textu
  isTooLong(maxLength: number): boolean {
    return this.text.length > maxLength;
  }

  // Statická metoda – validace e-mailu
  static isEmail(text: string): boolean {
    return text.includes("@") && text.includes(".");
  }
}

// Použití statické metody
console.log(Validator.isEmail("test@example.com")); // true
console.log(Validator.isEmail("chyba#email")); // false

// Použití instanční metody
const validator = new Validator("Dlouhý text...");
console.log(validator.isTooLong(5)); // true
