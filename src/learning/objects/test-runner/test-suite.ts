// src/learning/objects/test-runner/test-suite.ts

import { Status, TestCase } from "./test_case.ts";

export class TestSuite {
  name: string;
  tests: TestCase[];

  constructor(name: string) {
    this.name = name;
    this.tests = [];
    console.log(`[TEST-SUITE] Suite Created: ${this.name}`);
  }

  addTestCase(testCase: TestCase) {
    this.tests.push(testCase);
    console.log(`[TEST-SUITE] ${this.name} - TestCase Added: ${testCase.name}`);
  }

  runAllTestCases() {
    console.log(`[TEST-SUITE] Run All Test Cases in Test Suite: ${this.name}`);
    if (this.tests.length > 0) {
      this.tests.forEach((test) => {
        test.run();
      });
    } else {
      console.log(`[TEST-SUITE] No Tests in Test Suite: ${this.name}`);
    }
  }

  private filterTestCasesByStatus(status: Status) {
    const filtered = this.tests.filter((test) => test.getStatus() === status);
    return filtered;
  }

  logOverview() {
    console.log(`===== TEST SUITE REPORT =====`);
    console.log(`Test Suite: ${this.name}`);
    console.log(`Passed: ${this.filterTestCasesByStatus("Passed").length}`);
    console.log(`Failed: ${this.filterTestCasesByStatus("Failed").length}`);
    console.log(
      `In Progress: ${this.filterTestCasesByStatus("In Progress").length}`,
    );
    console.log(`Pending ${this.filterTestCasesByStatus("Pending").length}`);
    console.log(`Total Tests: ${this.tests.length}`);
    console.log(
      `Completed: ${Math.round((this.filterTestCasesByStatus("Passed").length / this.tests.length) * 100)}%`,
    );
    console.log(`=============================`);
  }
}
