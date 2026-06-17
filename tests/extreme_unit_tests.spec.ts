import { expect } from "chai";
import { Calculator } from "../src/calculator/calculator_oop.ts";

describe("Calculator Extreme", () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe("add", () => {
    it("měl by sečíst dvě kladná čísla", () => {
      expect(calculator.add(5, 3)).to.equal(8);
    });

    it("měl by sečíst záporná čísla", () => {
      expect(calculator.add(-5, -3)).to.equal(-8);
    });

    it("měl by sečíst kladné a záporné číslo", () => {
      expect(calculator.add(5, -3)).to.equal(2);
    });

    it("měl by sečíst s nulou", () => {
      expect(calculator.add(5, 0)).to.equal(5);
      expect(calculator.add(0, 5)).to.equal(5);
    });

    it("měl by sečíst desetinná čísla", () => {
      expect(calculator.add(1.5, 2.3)).to.be.closeTo(3.8, 0.001);
    });

    it("měl by zvládnout velmi velká čísla", () => {
      expect(calculator.add(Number.MAX_SAFE_INTEGER, 1)).to.equal(
        Number.MAX_SAFE_INTEGER + 1,
      );
    });
  });

  describe("subtract", () => {
    it("měl by odečíst dvě kladná čísla", () => {
      expect(calculator.subtract(8, 3)).to.equal(5);
    });

    it("měl by odečíst záporná čísla", () => {
      expect(calculator.subtract(-5, -3)).to.equal(-2);
    });

    it("měl by odečíst kladné od záporného", () => {
      expect(calculator.subtract(-5, 3)).to.equal(-8);
    });

    it("měl by odečíst záporné od kladného", () => {
      expect(calculator.subtract(5, -3)).to.equal(8);
    });

    it("měl by odečíst nulu", () => {
      expect(calculator.subtract(5, 0)).to.equal(5);
    });

    it("měl by odečíst od nuly", () => {
      expect(calculator.subtract(0, 5)).to.equal(-5);
    });

    it("měl by odečíst shodná čísla", () => {
      expect(calculator.subtract(5, 5)).to.equal(0);
    });

    it("měl by odečíst desítková čísla", () => {
      expect(calculator.subtract(5.7, 2.3)).to.be.closeTo(3.4, 0.001);
    });
  });

  describe("multiply", () => {
    it("měl by násobit dvě kladná čísla", () => {
      expect(calculator.multiply(4, 3)).to.equal(12);
    });

    it("měl by násobit záporná čísla", () => {
      expect(calculator.multiply(-4, -3)).to.equal(12);
    });

    it("měl by násobit kladné a záporné číslo", () => {
      expect(calculator.multiply(4, -3)).to.equal(-12);
      expect(calculator.multiply(-4, 3)).to.equal(-12);
    });

    it("měl by násobit nulou", () => {
      expect(calculator.multiply(5, 0)).to.equal(0);
      expect(calculator.multiply(0, 5)).to.equal(0);
    });

    it("měl by násobit jedničkou", () => {
      expect(calculator.multiply(5, 1)).to.equal(5);
      expect(calculator.multiply(1, 5)).to.equal(5);
    });

    it("měl by násobit desítková čísla", () => {
      expect(calculator.multiply(2.5, 4)).to.equal(10);
    });

    it("měl by zvládnout velmi malá čísla", () => {
      expect(calculator.multiply(0.1, 0.2)).to.be.closeTo(0.02, 0.001);
    });
  });

  describe("divide", () => {
    it("měl by dělit dvě kladná čísla", () => {
      expect(calculator.divide(15, 3)).to.equal(5);
    });

    it("měl by dělit záporná čísla", () => {
      expect(calculator.divide(-15, -3)).to.equal(5);
    });

    it("měl by dělit kladné a záporné číslo", () => {
      expect(calculator.divide(15, -3)).to.equal(-5);
      expect(calculator.divide(-15, 3)).to.equal(-5);
    });

    it("měl by dělit číslo samo sebou", () => {
      expect(calculator.divide(7, 7)).to.equal(1);
    });

    it("měl by dělit nulu nenulou", () => {
      expect(calculator.divide(0, 5)).to.equal(0);
    });

    it("měl by vyhodit chybu při dělení nulou", () => {
      expect(() => calculator.divide(5, 0)).to.throw("Nelze dělit nulou");
    });

    it("měl by vyhodit chybu při dělení nuly nulou", () => {
      expect(() => calculator.divide(0, 0)).to.throw("Nelze dělit nulou");
    });

    it("měl by dělit desítková čísla", () => {
      expect(calculator.divide(7.5, 2.5)).to.equal(3);
    });

    it("měl by vytvořit nekonečný výsledek", () => {
      expect(calculator.divide(1, 3)).to.be.closeTo(0.333333, 0.000001);
    });

    it("měl by vrátit celé číslo když je výsledek celý", () => {
      expect(calculator.divide(8, 2)).to.equal(4);
    });
  });

  // Stress testy
  describe("okrajové případy", () => {
    it("měl by zvládnout maximum safe integer", () => {
      const max = Number.MAX_SAFE_INTEGER;
      expect(calculator.add(max, 0)).to.equal(max);
      expect(calculator.subtract(max, 0)).to.equal(max);
      expect(calculator.multiply(max, 1)).to.equal(max);
      expect(calculator.divide(max, 1)).to.equal(max);
    });

    it("měl by zvládnout minimum safe integer", () => {
      const min = Number.MIN_SAFE_INTEGER;
      expect(calculator.add(min, 0)).to.equal(min);
      expect(calculator.subtract(min, 0)).to.equal(min);
      expect(calculator.multiply(min, 1)).to.equal(min);
      expect(calculator.divide(min, 1)).to.equal(min);
    });

    it("měl by zvládnout velmi malá čísla blízko nule", () => {
      const tiny = Number.EPSILON;
      expect(calculator.add(tiny, tiny)).to.be.closeTo(
        2 * tiny,
        Number.EPSILON,
      );
    });
  });
});
