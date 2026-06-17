function isValidBirthNumber(birthNumber: string): boolean {
  const cleanedBirthNumber = birthNumber.replace("/", "");
  if (cleanedBirthNumber.length !== 10) {
    return false;
  }
  const num = BigInt(cleanedBirthNumber);
  return num % 11n === 0n;
}

export function generateBirthNumber(
  birthDate: Date,
  gender: "male" | "female",
): string {
  const year = birthDate.getFullYear() % 100;
  let month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();

  if (gender === "female") {
    month += 50;
  }

  const datePart = `${year.toString().padStart(2, "0")}${month.toString().padStart(2, "0")}${day.toString().padStart(2, "0")}`;

  for (let i = 0; i < 10000; i++) {
    const serial = i.toString().padStart(4, "0");
    const potentialBirthNumber = `${datePart}${serial}`;
    if (isValidBirthNumber(potentialBirthNumber)) {
      return `${datePart.substring(0, 6)}/${serial}`;
    }
  }

  throw new Error(
    "Could not generate a valid birth number for the given date.",
  );
}
