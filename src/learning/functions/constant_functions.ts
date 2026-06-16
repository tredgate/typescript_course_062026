// src/learning/functions/constant_functions.ts

const logTextConst = (textParameter: string, timestamp: string) => {
  console.log(timestamp + " - " + textParameter);
};

logTextConst("Používáme const funkci", new Date().toISOString()); // ? new Date().toISOString() nám vrací datum a čas ve formátu: YYYY-MM-DDThh:mm:ssZ v UTC časové zóně
