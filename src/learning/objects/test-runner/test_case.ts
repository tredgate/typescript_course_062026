// src/learning/objects/test-runner/test_case.ts

export type Status = "Pending" | "Passed" | "Failed" | "In Progress";

export class TestCase {
  name: string;
  private status: Status = "Pending";

  constructor(name: string) {
    this.name = name;
  }

  run() {
    console.log(`Running test "${this.name}"`);
    this.status = "In Progress";
  }

  pass() {
    console.log(`Test Case "${this.name}" is successfully finished [PASSED].`);
    this.status = "Passed";
  }

  fail() {
    console.log(`Test Case "${this.name}" failed [FAILED].`);
    this.status = "Failed";
  }

  getStatus() {
    return this.status;
  }
}
