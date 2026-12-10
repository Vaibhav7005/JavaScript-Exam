const prompt = require("prompt-sync")();
let sentence = prompt("Enter a sentence:");

if (sentence === null) {
  sentence = "";
}

let charCount = 0;      
let vowels = 0;
let consonants = 0;
let spaces = 0;
let reversed = "";

let currentWord = "";
let longestWord = "";

for (let i = 0; i < sentence.length; i++) {
  let ch = sentence[i];

  if (ch === " ") {
    spaces++;

    
    if (currentWord.length > longestWord.length) {
      longestWord = currentWord;
    }
    currentWord = "";
  } else {
    charCount++;
    currentWord = currentWord + ch;

    
    let isLetter = (ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z");

    if (isLetter) {
      if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u" ||
          ch === "A" || ch === "E" || ch === "I" || ch === "O" || ch === "U") {
        vowels++;
      } else {
        consonants++;
      }
    }
  }
}


if (currentWord.length > longestWord.length) {
  longestWord = currentWord;
}


for (let i = sentence.length - 1; i >= 0; i--) {
  reversed = reversed + sentence[i];
}


console.log("Sentence: " + sentence);
console.log("1. Total characters (excluding spaces): " + charCount);
console.log("2. Vowels: " + vowels);
console.log("3. Consonants: " + consonants);
console.log("4. Spaces: " + spaces);
console.log("5. Reversed sentence: " + reversed);
console.log("6. Longest word: " + longestWord);