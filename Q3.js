const prompt = require("prompt-sync")();
let balance = 10000;   
let choice;

do {
  choice = Number(prompt(
    "===== ATM MENU =====\n" +
    "1. Check Balance\n" +
    "2. Deposit Money\n" +
    "3. Withdraw Money\n" +
    "4. Exit\n\n" +
    "Enter your choice (1-4):"
  ));

  switch (choice) {

    case 1:
      console.log("Your current balance is ₹" + balance);
      break;

    case 2:
      let depositAmount = Number(prompt("Enter amount to deposit:"));

      if (isNaN(depositAmount) || depositAmount <= 0) {
        console.log("Invalid deposit! Amount must be greater than zero.");
      } else {
        balance = balance + depositAmount;
        console.log("₹" + depositAmount + " deposited successfully. New balance: ₹" + balance);
      }
      break;

    case 3:
      let withdrawAmount = Number(prompt("Enter amount to withdraw:"));

      if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
        console.log("Invalid amount! Please enter a positive number.");
      } else if (withdrawAmount % 100 !== 0) {
        console.log("Withdrawal failed! Amount must be a multiple of 100.");
      } else if (withdrawAmount > balance) {
        console.log("Withdrawal failed! Insufficient balance. Available: ₹" + balance);
      } else {
        balance = balance - withdrawAmount;
        console.log("₹" + withdrawAmount + " withdrawn successfully. Remaining balance: ₹" + balance);
      }
      break;

    case 4:
      console.log("Thank you for using the ATM. Goodbye!");
      break;

    default:
      console.log("Invalid choice! Please select a number between 1 and 4.");
  }

} while (choice !== 4);