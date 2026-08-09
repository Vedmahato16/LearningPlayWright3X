// 16 July 2026
// String Operators in JavaScript
// String operators are used to perform operations on strings. 
// JavaScript supports the following string operators:
// 1. Concatenation (+)
// 2. Concatenation Assignment (+=)

let s = "Hi";
console.log(typeof s); // Output: string

// 1. Concatenation (+) - Combines two or more strings into one string
let str1 = "Hello, ";
let str2 = "World!";
let result = str1 + str2;

console.log("Concatenation (+):", result); // Output: Concatenation (+): Hello, World!

// 2. Concatenation Assignment (+=) - Appends the value of the right operand to the left operand and assigns the result to the left operand
let str3 = "Hello, ";
str3 += "World!"; // Equivalent to str3 = str3 + "World!"

console.log("Concatenation Assignment (+=):", str3); // Output: Concatenation Assignment (+=): Hello, World!

console.log("Hello" + "earthlings"); // Output: Helloearthlings
console.log("Hello" , "earthlings"); // Output: Hello earthlings. storing multiple strings in a single variable is not possible, so we can use comma to store multiple strings in a single variable. It will return the output as a string with space between them.
console.log(1,2,3,4, "Hello" + "earthlings"); // Output: 1 2 3 4 Helloearthlings