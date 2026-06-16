// src/learning/objects/object_literals.ts

// * Vlastní type pro object literal
type User = {
  name: string;
  email: string;
  age: number;
  isActive: boolean;
};

// * Object Literal (z něj vzniknul JSON)
const testUser: User = {
  name: "Jan Novák",
  email: "jan@test.org",
  age: 52,
  isActive: true,
};

console.log("Email usera: " + testUser.email);

// * Funkce s parametrem typu User, pro předávání object literálů
function registerUser(user: User) {
  console.log("========= REGISTRACE UŽIVATELE =========");
  console.log(`Jméno:\t\t${user.name}`);
  console.log(`Email:\t\t${user.email}`);
  console.log(`Věk:\t\t${user.age}`);
  console.log(`Aktivní:\t\t${user.isActive}`);
  console.log("========================================");
}

// * Volání funkce s testUser object literalem
registerUser(testUser);
