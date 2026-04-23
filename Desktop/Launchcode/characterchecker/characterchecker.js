const readline = require('readline-sync');
console.log("Hello User!");
let userQuestion = readline.question("Can you type a word or sentence?");
console.log(userQuestion)
let userQuestion1 = readline.question("Can you tell an index number to find the character in that index?");
console.log("The charcter is " + userQuestion[userQuestion1]);

