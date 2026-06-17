// src/learning/data-generation/faker.ts

// import { faker } from "@faker-js/faker"; // ? V případě chyby přidat: `type: "module"` do package.json
import { fakerCS_CZ as faker } from "@faker-js/faker"; // ? Český faker - generuje česky znějící data.

const firstName = faker.person.firstName("female");
const lastName = faker.person.lastName("female");
const email = faker.internet.email({
  firstName: firstName,
  lastName, // ? zkrácená verze: `lastName: lastName` <- možné použít jen pokud se názvy property a proměnné rovnají.
  provider: "seznam.cz",
});

console.log(`Jméno a příjmení: ${firstName} ${lastName}, email: ${email}`);
