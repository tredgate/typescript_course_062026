const studentPoints = 50;
const graduationLimit = 75;
const studentName = "Alena Novotná";

if (studentPoints >= graduationLimit) {
  console.log(
    `Student/ka ${studentName} úspěšně dokončil/a studium s ${studentPoints} body.`,
  );
} else {
  console.log(
    `Student/ka ${studentName} nedokončil/a studium s ${studentPoints} body. Limit pro úspěšné dokončení studia byl: ${graduationLimit} bodů. Studentovi/ce chybělo ${graduationLimit - studentPoints} bodů.`,
  );
  // ? Bez template literal
  //   console.log(
  //     "Student/ka " +
  //       studentName +
  //       " nedokončil/a studium s " +
  //       studentPoints +
  //       " body. Limit pro úspěšné dokončení studia byl: " +
  //       graduationLimit +
  //       " bodů. Studentovi/ce chybělo " +
  //       (graduationLimit - studentPoints) +
  //       " bodů.",
  //   );
}
