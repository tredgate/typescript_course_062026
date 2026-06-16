// src/learning/types/function_types.ts

function getCity(): string {
  // ? Funkce vždy musí vracet string
  const city = "Praha";
  return city;
}

function getStreet() {
  // ? Návratový typ funkce je určený implicitně - neprobíhá kontrola konzistence
  return "Nová 154";
}

const zipCodeCz = (): number => {
  return 19800;
};

console.log(`${getStreet()}, ${getCity()} ${zipCodeCz()}`);
