// src/learning/cycles/for_each.ts

const foods = ["chleba", "šunka", "sýr", "paštika", "halloumi"];

foods.forEach((food) => {
  console.log("Jídlo: " + food);
});

// * Alternativa: for
console.log("For cyklus:");
for (let i = 0; i < foods.length; i++) {
  console.log("Jídlo: " + foods[i]);
}
