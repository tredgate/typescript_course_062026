let email: string; // ? Použití typové anotace. Proměnná let je nyní string (nemůžeme do ní uložit žádný jiný datový typ).
email = "mail@seznam.cz"; // * OK - hodnota je string
// email = true; // ! NOK - hodnota je boolean, nevalidní typ: Type 'boolean' is not assignable to type 'string'.

let address = "Nová 12"; // ? Implicitní typová anotace - string - přiřadí se z hodnoty, pokud dělám deklaraci s inicializací.

let zipCode; // ? Implicitně přiřazený typ any, datová interference - můžu si do proměnné uložit co chci. Stejně jako: let zipCode: any;
zipCode = "19800"; // * OK - můžu uložit do any
zipCode = 19800; // * OK - můžu uložit do any
zipCode = undefined; // * OK - můžu uložit do any
