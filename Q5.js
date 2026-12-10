
const prompt = require("prompt-sync")();

let username = prompt("Enter a username:");


if (username === null) {
  username = "";
}

let isValid = true;
let reasons = "";


if (username.length < 5) {
  isValid = false;
  reasons = reasons + "\n- Must contain at least 5 characters.";
}

let hasSpace = false;
for (let i = 0; i < username.length; i++) {
  if (username[i] === " ") {
    hasSpace = true;
  }
}
if (hasSpace) {
  isValid = false;
  reasons = reasons + "\n- Must not contain spaces.";
}


let first = username[0];
let startsWithAlphabet =
  (first >= "a" && first <= "z") || (first >= "A" && first <= "Z");

if (!startsWithAlphabet) {
  isValid = false;
  reasons = reasons + "\n- Must start with an alphabet.";
}


let hasNumber = false;
for (let i = 0; i < username.length; i++) {
  if (username[i] >= "0" && username[i] <= "9") {
    hasNumber = true;
  }
}
if (!hasNumber) {
  isValid = false;
  reasons = reasons + "\n- Must contain at least one number.";
}


let last = username[username.length - 1];
let endsWithNumber = last >= "0" && last <= "9";

if (endsWithNumber) {
  isValid = false;
  reasons = reasons + "\n- Must not end with a number.";
}


console.log("Username entered: " + username);
if (isValid) {
  console.log("Result: VALID username.");
  console.log("Reason: All conditions are satisfied.");
} else {
  console.log("Result: INVALID username.");
  console.log("Reason(s):" + reasons);
}