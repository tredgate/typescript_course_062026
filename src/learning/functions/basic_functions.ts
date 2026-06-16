// src/learning/functions/basic_functions.ts

logText();

function logText() {
  console.log("Hello World!");
}

function logTextParam(textParameter: string) {
  console.log("2026-06-16 09:11:51 - " + textParameter);
}

logText();
logText();
logTextParam("Programujeme v TypeScriptu!");
logTextParam("TS je boží.");
