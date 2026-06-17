import { expect } from "chai";
import { Calculator } from "../src/calculator/calculator_oop.ts";

// tests/unit_calculator.spec.ts
describe("Jednotkové testy kalkulačky ", () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  it("Calculator.add(2, 3) se rovná 5", () => {
    const addResult = calculator.add(2, 3);

    expect(addResult).to.equal(5);
    // expect(calculator.add(2, 3)).to.equal(5); // ? Stejný zápis bez proměnných
  });

  it("Calculator.subtract(3, 2) se rovná 1", () => {
    const result = calculator.subtract(3, 2);

    expect(result).to.equal(1);
  });

  it("Calculator.multiply(2, 3) se rovná 6", () => {
    const result = calculator.multiply(2, 3);

    expect(result).to.equal(6);
  });

  it("Calculator.divide(6, 3) se rovná 2", () => {
    const result = calculator.divide(6, 3);

    expect(result).to.equal(2);
  });
});
