const prompt = require("prompt-sync")();
let units = Number(prompt("Enter units consumed:"));


if (isNaN(units) || units < 0) {
  console.log("Invalid input! Please enter a valid number of units.");
} else {
  let charges = 0;

  if (units <= 100) {
    charges = units * 2;                                  
  } else if (units <= 200) {
    charges = (100 * 2) + (units - 100) * 3;            
  } else {
    charges = (100 * 2) + (100 * 3) + (units - 200) * 5;  
  }

 
  let surcharge = 0;
  if (charges > 1000) {
    surcharge = charges * 5 / 100;
  }

  let finalBill = charges + surcharge;


  console.log("Units consumed: " + units);
  console.log("Electricity charges: ₹" + charges);
  console.log("Surcharge: ₹" + surcharge);
  console.log("Final bill amount: ₹" + finalBill);
}