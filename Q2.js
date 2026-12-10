const prompt = require("prompt-sync")();
let num = Number(prompt("Enter a number:"));


if (isNaN(num) || num % 1 !== 0) {
  console.log("Invalid input! Please enter a whole number.");
} else {
  console.log("Number entered: " + num);

  
  if (num > 0) {
    console.log("Sign: Positive");
  } else if (num < 0) {
    console.log("Sign: Negative");
  } else {
    console.log("Sign: Zero");
  }

  
  if (num !== 0) {
    if (num % 2 === 0) {
      console.log("Type: Even");
    } else {
      console.log("Type: Odd");
    }
  }

  
  if (num % 3 === 0 && num % 5 === 0) {
    console.log("Divisible by both 3 and 5: Yes");
  } else {
    console.log("Divisible by both 3 and 5: No");
  }

  
  let absNum = num;
  if (num < 0) {
    absNum = -num;
  }

  if (absNum >= 10 && absNum <= 99) {
    console.log("Digits: Two-digit number");
  } else if (absNum >= 100 && absNum <= 999) {
    console.log("Digits: Three-digit number");
  } else {
    console.log("Digits: Other number");
  }
}