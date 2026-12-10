
const prompt = require("prompt-sync")();


let n = Number(prompt("Enter a number n:"));


if (isNaN(n) || n <= 0 || n % 1 !== 0) {
  console.log("Invalid input! Please enter a positive whole number.");
} else {

  
  console.log("Pattern:");
  for (let i = 1; i <= n; i++) {          
    let row = "";
    for (let j = 1; j <= i; j++) {        
      row = row + j;
    }
    console.log(row);
  }

  
  console.log("Reverse pattern:");
  for (let i = n; i >= 1; i--) {          
    let row = "";
    for (let j = 1; j <= i; j++) {        
      row = row + j;
    }
    console.log(row);
  }
}