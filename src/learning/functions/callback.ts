// src/learning/functions/callback.ts

function greet(name: string, actionAfterGreeting: () => void) {
  console.log("Ahoj " + name + "!");
  actionAfterGreeting();
  console.log("A to je konec!");
}

greet("Anna", () => {
  console.log("Jmenuju se Anna");
  console.log("2 + 3 = 5");
});

greet("Tomáš", () => {
  console.log("Jak je?");
});
