// Comparision Operators in JavaScript
// Comparision operators are used to compare values and return a boolean result.
// JavaScript supports the following comparision operators:
// 1. Equal (==)
// 2. Not Equal (!=)
// 3. Strict Equal (===)
// 4. Strict Not Equal (!==)
// 5. Greater Than (>)
// 6. Less Than (<)
// 7. Greater Than or Equal (>=)
// 8. Less Than or Equal (<=)

let a = 10;
let b = 20;
let c = "10";

// comparision operators (Will always return a boolean value, true or false)
// 1. Equal (==) - Checks if two values are equal, Loosly compares values
// 2. Strict Equal (===) - Checks if two values are equal and of the same type, Strictly compares values

console.log("a == b:", a == b); // Output: a == b: false
console.log("a != b:", a != b); // Output: a != b: true
console.log("a === c:", a === c); // Output: a === c: false
console.log("a !== c:", a !== c); // Output: a !== c: true
console.log("a > b:", a > b); // Output: a > b: false
console.log("a < b:", a < b); // Output: a < b: true
console.log("a >= b:", a >= b); // Output: a >= b: false
console.log("a <= b:", a <= b); // Output: a <= b: true


//Dominoz == Pizza Hut -> True (as both are pizza chains)
//Dominoz === Pizza Hut -> False (as both are pizza chains but not the same brand, taste, or quality)

console.log(5 == "5"); // Output: true (loose equality) note: the value is the same but the datatype is different, so it returns true
console.log(5 === "5"); // Output: false (strict equality) Value + Datatype must be same for strict equality to return true

// console.log(5 !=== "5"); // This doesn't work, as !=== is not a valid operator.



