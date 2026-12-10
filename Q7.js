const prompt = require("prompt-sync")();
let customerName = prompt("Enter customer name:");
let numProducts = Number(prompt("Enter number of products purchased:"));

if (isNaN(numProducts) || numProducts <= 0 || numProducts % 1 !== 0) {
  console.log("Invalid number of products!");
} else {
  let totalAmount = 0;
  let totalQuantity = 0;

  
  for (let i = 1; i <= numProducts; i++) {
    let productName = prompt("Product " + i + " - Enter product name:");
    let price = Number(prompt("Product " + i + " - Enter price:"));
    let quantity = Number(prompt("Product " + i + " - Enter quantity:"));

    
    if (isNaN(price) || isNaN(quantity) || price < 0 || quantity <= 0) {
      console.log("Invalid price/quantity for " + productName + ". Product skipped.");
    } else {
      totalAmount = totalAmount + (price * quantity);
      totalQuantity = totalQuantity + quantity;
    }
  }

  
  let discountPercent = 0;
  if (totalAmount >= 10000) {
    discountPercent = 15;
  } else if (totalAmount >= 5000) {
    discountPercent = 10;
  } else if (totalAmount >= 1000) {
    discountPercent = 5;
  } else {
    discountPercent = 0;
  }

  let discount = totalAmount * discountPercent / 100;

  
  let additionalDiscount = 0;
  if (totalQuantity > 5) {
    additionalDiscount = 100;
  }

  let finalAmount = totalAmount - discount - additionalDiscount;

  
  let category = "Regular Customer";
  if (finalAmount > 10000) {
    category = "Premium Customer";
  }

  
  console.log("Customer Name: " + customerName);
  console.log("");
  console.log("Total Products: " + totalQuantity);
  console.log("Total Amount: ₹" + totalAmount);
  console.log("Discount: ₹" + discount);
  console.log("Additional Discount: ₹" + additionalDiscount);
  console.log("Final Amount: ₹" + finalAmount);
  console.log("");
  console.log("Customer Category: " + category);
}