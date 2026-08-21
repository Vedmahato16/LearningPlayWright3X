// Bitwise Operators in JavaScript are used to perform bit-level operations on binary numbers.
// JavaScript supports the following bitwise operators:
// 1. Bitwise AND (&)
// 2. Bitwise OR (|)
// 3. Bitwise XOR (^)
// 4. Bitwise NOT (~)
// 5. Left Shift (<<)
// 6. Right Shift (>>)
// 7. Zero Fill Right Shift (>>>)

// Example of Bitwise AND (&)
let num1 = 5; // Binary: 0101
let num2 = 3; // Binary: 0011
let result = num1 & num2; // Binary: 0001 (1 in decimal)
console.log(result); // Output: 1

//    0101   (this is 5)
// &  0011   (this is 3)
//   -------------------
//    0001   (this is 1)

// Example of Bitwise OR (|)
let result2 = num1 | num2; // Binary: 0111 (7 in decimal)
console.log(result2); // Output: 7

// Example of Bitwise XOR (^)
let result3 = num1 ^ num2; // Binary: 0110 (6 in decimal)
console.log(result3); // Output: 6

// Example of Bitwise NOT (~)
let result4 = ~num1; // Binary: 1010 (10 in decimal)
console.log(result4); // Output: -6