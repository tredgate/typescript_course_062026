// src/learning/ai/ai_generators.ts

function generateRandomPassword(length: number): string {
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  return password;
}

const randomPassword = generateRandomPassword(12);
console.log(`Generated Random Password: ${randomPassword}`);

// Function to generate czech random first Name with optional gender parameter

function generateRandomCzechFirstName(gender?: "male" | "female"): string {
  const maleNames = ["Jan", "Petr", "Josef", "Martin", "Tomáš"];
  const femaleNames = ["Jana", "Petra", "Marie", "Martina", "Tereza"];
  const names =
    gender === "male"
      ? maleNames
      : gender === "female"
        ? femaleNames
        : [...maleNames, ...femaleNames];
  const randomIndex = Math.floor(Math.random() * names.length);
  return names[randomIndex];
}

const randomMaleName = generateRandomCzechFirstName("male");
const randomFemaleName = generateRandomCzechFirstName("female");
console.log(`Generated Random Male Name: ${randomMaleName}`);
console.log(`Generated Random Female Name: ${randomFemaleName}`);
