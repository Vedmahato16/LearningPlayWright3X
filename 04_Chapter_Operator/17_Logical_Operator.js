// ====== Logical Operators in JavaScript ======
// Logical operators are used to determine the logic between variables or values.
// JavaScript supports the following logical operators:
// 1. AND (&&)
// 2. OR (||)
// 3. NOT (!)

let a = true;
let b = false;

console.log("a && b:", a && b); // Output: a && b: false
console.log("a || b:", a || b); // Output: a || b: true
console.log("!a:", !a); // Output: !a: false

let x = 5;
let y = 10;
let z = 15;

// Logical AND (&&) - Returns true if both operands are true
console.log("x < y && y < z:", x < y && y < z); // Output: true

// Logical OR (||) - Returns true if at least one operand is true
console.log("x < y || y > z:", x < y || y > z); // Output: true

// Logical NOT (!) - Returns true if the operand is false, and vice versa
console.log("!false:", !false); // Output: true
console.log("!true:", !true); // Output: false