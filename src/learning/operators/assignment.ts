// src/learning/operators/assignment.ts

let c = 10;
let d = 5;

// Přiřazení součtu c + d do c
c = c + d; // * Standard = 15
console.log("c: " + c);
c += d; // * Zkrácený tvar, výsledek: 15 + 5 = 20
console.log("c: " + c);

// Přiřazení výsledku násobení c * d do c;
c = c * d; // * Výsledek: 20 * 5 = 100
console.log("c: " + c);
c *= d; // * Výsledek: 100 * 5 = 500
console.log("c: " + c);
