// src/learning/objects/test-runner/test_runner.ts

import { TestSuite } from "./test-suite.ts";
import { TestCase } from "./test_case.ts";

const myTest = new TestCase(
  "Přihlášení do aplikace funguje s přihlašovacími údaji",
);

console.log(`Název testu: ${myTest.name}`);
console.log(`Aktuální stav testu: ${myTest.getStatus()}`);

myTest.run();
console.log(`Aktuální stav testu: ${myTest.getStatus()}`);
myTest.pass();
console.log(`Aktuální stav testu: ${myTest.getStatus()}`);
myTest.fail();
console.log(`Aktuální stav testu: ${myTest.getStatus()}`);

// * Využití Test Suite
const loginSuite = new TestSuite("App Login Tests");
const succLogin = new TestCase("Success Login");
const failedLogin = new TestCase("Failed Login - Incorrect Creds");
const emptyInputs = new TestCase("Failed Login - Empty Inputs");
const mobileLogin = new TestCase("Mobile Success Login");
const lowResLogin = new TestCase("Low Res Login");
const integrationLogin = new TestCase("SIT Login");

loginSuite.logOverview();

loginSuite.addTestCase(succLogin);
loginSuite.addTestCase(failedLogin);
loginSuite.addTestCase(emptyInputs);
loginSuite.addTestCase(mobileLogin);
loginSuite.addTestCase(lowResLogin);
loginSuite.addTestCase(integrationLogin);

loginSuite.logOverview();
loginSuite.runAllTestCases();
lowResLogin.pass();
mobileLogin.fail();
integrationLogin.pass();
loginSuite.logOverview();
