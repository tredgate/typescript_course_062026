// src/learning/date-time/dayjs.ts
import dayjs from "dayjs";

const now = dayjs().format();

// * Aktuální čas v ISO 8601 - 2026-06-17T10:59:22+02:00
console.log(now);

// * Formátování času a data
console.log(`Český datum a čas: ${dayjs().format("D. M. YYYY - HH:mm")}`);
console.log(`Datum: ${dayjs().format("DD.MM.YYYY")}`);
console.log(`UK date: ${dayjs().format("DD/MM/YYYY")}`);

// * Práce s datumem a časem
console.log(`Datum za týden: ${dayjs().add(1, "week").format("DD.MM.YYYY")}`);
console.log(
  `Datum před 2 měsíci: ${dayjs().subtract(2, "months").format("DD.MM.YYYY")}`,
);

const futureDate = dayjs()
  .add(2, "years")
  .add(3, "months")
  .add(20, "days")
  .format("DD.MM.YYYY");
console.log(`Datum za 2 roky, 3 měsíce, 20 dnů v budoucnosti: ${futureDate}`);

// * Převod na date v rámci dayjs
const givenDateTime = "2026-05-15T12:41:03Z";
const processedTime = dayjs(givenDateTime).add(2, "hours").format();

console.log(processedTime);
