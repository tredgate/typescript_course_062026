// src/learning/async/basic_promises.ts

async function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // ? setTimeout je funkce, která vykoná zadanou funkci po zadaném počtu milisekund.
      resolve();
    }, ms);
  });
}

console.log("Čekám 2 sekundy...");
// ? Vytvoření Promise, který se vyřeší po 2 sekundách a vypíše zprávu.
wait(2000).then(() => {
  console.log("2sekundy uplynuly");
});
console.log("Po čekání");
