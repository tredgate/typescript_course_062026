// src/learning/conditions/alcohol_eligibility.ts

const actualAge = -20;
const drinkingAgeLimit = 18;
const personName = "Josef Nový";

if (actualAge >= drinkingAgeLimit) {
  console.log(`${personName} už může pít alkohol.`); // ? zpětný apostrof: pravý ALT + ý, EN: klávesa pod ESC
  // alternativa k standardnímu stringu: console.log(actualAge + " už může pít alkohol");
} else if (actualAge >= 0) {
  console.log(
    `${personName} ještě nemůže pít alkohol. Chybí mu ještě ${drinkingAgeLimit - actualAge} rok/let.`,
  );
} else {
  console.error("Neplatný věk");
}
