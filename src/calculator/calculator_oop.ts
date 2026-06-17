export class Calculator {
  add(a: number, b: number) {
    const result = a + b;
    return result;
  }

  subtract(a: number, b: number) {
    const result = a - b;
    return result;
  }

  multiply(a: number, b: number) {
    const result = a * b;
    return result;
  }

  divide(a: number, b: number) {
    if (b == 0) {
      throw new Error("Nelze dělit nulou"); // ? Vyhodí chybu, pokud je b nula => nelze dělit nulou
    }
    const result = a / b;
    return result;
  }
}
