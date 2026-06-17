// tests/failing.spec.ts

import { expect } from "chai";

describe("Padající test", () => {
  it("1 = 2", () => {
    expect(1).to.equal(2);
  });

  it("1 = 2 (vlastní zpráva)", () => {
    expect(1, "Moje assert zpráva").to.equal(2);
  });
});
