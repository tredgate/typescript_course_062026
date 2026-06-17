// src/learning/types/custom_types.ts

// Vytvoření tzv. union type pro naše data
type Language = "cs" | "en" | "de" | "fr" | "es";
type Level = "beginner" | "intermediate" | "advanced";
type Tools =
  | "Cypress"
  | "Playwright"
  | "Selenium"
  | "Postman"
  | "SOAPUI"
  | "SQL Developer";
type ProgrammingLanguage = "JavaScript" | "TypeScript" | "Python" | "Java";
type ZipCode = string | number;

type Student = {
  name: string;
  age: number;
  languages: Language[];
  level: Level;
  tools: Tools[];
  programmingLanguages: ProgrammingLanguage[];
  address: {
    street: string;
    orientationNumber?: number; // ? Otazník znamená, že se jedná o nepovinné pole
    city: string;
    zipCode: ZipCode;
  };
};

function logStudentInfo(student: Student): void {
  console.log("===============================");
  console.log("Student Information:");
  console.log("===============================");
  console.log(`Name: ${student.name}`);
  console.log(`Age: ${student.age}`);
  console.log(`Languages: ${student.languages.join(", ")}`);
  console.log(`Level: ${student.level}`);
  console.log(`Tools: ${student.tools.join(", ")}`);
  console.log(
    `Programming Languages: ${student.programmingLanguages.join(", ")}`,
  );
  console.log(`-------\nAddress\n-------`);
  console.log(JSON.stringify(student.address, null, 2));
  console.log("\n");
}

const petrStudent: Student = {
  name: "Petr Novák",
  age: 25,
  languages: ["cs", "en"],
  level: "intermediate",
  tools: ["Cypress", "Postman"],
  programmingLanguages: ["JavaScript", "TypeScript"],
  address: {
    street: "Pelušková",
    city: "Praha",
    zipCode: 19800,
  },
};

const annaStudent: Student = {
  name: "Anna Smith",
  age: 30,
  languages: ["en", "de", "fr"],
  level: "advanced",
  tools: ["Playwright", "SQL Developer"],
  programmingLanguages: ["Python", "Java"],
  address: {
    street: "Truhlářská",
    orientationNumber: 1251,
    city: "Praha",
    zipCode: "110 00",
  },
};

logStudentInfo(petrStudent);
logStudentInfo(annaStudent);

// * Použítí globálního typu TestData z test_data.d.ts
const adminUser: TestData = {
  id: 1,
  isActive: true,
  username: "admin",
  password: "admin",
  name: "Admin User",
};
