// ? Nastavení funkce square, která bude vracet Promise, který se vyřeší po 1 sekundě a vrátí druhou mocninu zadaného čísla.
function square(number: number): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const result = number * number;
      resolve(result);
    }, 1000);
  });
}

async function main() {
  console.log("Vypočítání mocniny asynchronně");
  // * Bez použití await - kroky nejsou synchronizované (potvrzení operace mi přijde před výsledkem)
  square(2).then((result) => {
    console.log("Výsledek mocniny: " + result);
  }); // ? Toto je celé asynchronní - nejdříve se provede square funkce, pak se počká na výsledek, pak se vypíše
  console.log("Výsledek hotový!"); // ? Vypíše se před předchozím krokem, protože nečeká na dokončení square

  // * await - synchronizace kroků
  console.log("Synchronizované kroky");
  await square(2).then((result) => {
    console.log("Výsledek mocniny: " + result);
  });
  console.log("Výsledek hotový");

  // * Ukládání výsledků v rámci async
  const noAwaitResult = square(5);
  console.log("Výsledek bez await: " + noAwaitResult);

  const awaitResult = await square(5);
  console.log("Výsledek s await: " + awaitResult);
}

main();
