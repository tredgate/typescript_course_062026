import { generateBirthNumber } from "./birth_number_generator.ts";

// Bank account
function generateAccountNumber(): string {
  const prefix = Math.floor(Math.random() * 1000000)
    .toString()
    .padStart(6, "0");
  const mainPart = Math.floor(Math.random() * 10000000000)
    .toString()
    .padStart(10, "0");
  return `${prefix}-${mainPart}`;
}

function generateBankCode(): string {
  const bankCodes = [
    "0100",
    "0300",
    "0600",
    "0710",
    "0800",
    "2010",
    "2250",
    "2700",
    "3030",
    "5500",
    "6210",
  ];
  return bankCodes[Math.floor(Math.random() * bankCodes.length)];
}

function generateBankAccount(): string {
  return `${generateAccountNumber()}/${generateBankCode()}`;
}

// Loan
interface Loan {
  amount: number;
  interestRate: number;
  termInMonths: number;
  monthlyPayment: number;
}

function generateLoan(amount?: number, termInMonths?: number): Loan {
  const loanAmount =
    amount || Math.floor(Math.random() * (1000000 - 10000 + 1)) + 10000;
  const loanTermInMonths =
    termInMonths || Math.floor(Math.random() * (360 - 12 + 1)) + 12;
  const interestRate = parseFloat((Math.random() * (8 - 2) + 2).toFixed(2));

  const monthlyInterestRate = interestRate / 100 / 12;
  const monthlyPayment =
    (loanAmount * monthlyInterestRate) /
    (1 - Math.pow(1 + monthlyInterestRate, -loanTermInMonths));

  return {
    amount: loanAmount,
    interestRate: interestRate,
    termInMonths: loanTermInMonths,
    monthlyPayment: parseFloat(monthlyPayment.toFixed(2)),
  };
}

// Examples
console.log("--- Banking Data Generator ---");

console.log("\nGenerated Birth Number:");
console.log(generateBirthNumber(new Date(1990, 5, 15), "male"));
console.log(generateBirthNumber(new Date(1985, 10, 25), "female"));

console.log("\nGenerated Bank Account:");
console.log(generateBankAccount());

console.log("\nGenerated Loan:");
console.log(generateLoan());

console.log("\nGenerated Custom Loan:");
console.log(generateLoan(500000, 60));

console.log("\n--- End of Generation ---");
