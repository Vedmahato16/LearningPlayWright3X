// =================================
// Topic : All JavaScript Number Literals
// ================================

/*
    In JavaScript, numbers are ALWAYS of type "number" (except BigInt).
    There is NO separate int, float, double, etc.
    JS uses IEEE 754 double-precision 64-bit binary format.
    In JavaScript, a number literal is a way to represent numeric values directly in the code.

    
*/

// ================================
// 1. Interger Literals
// ================================

// Decimal Literal(Base 10 ) - most common number system used in everyday life
let decimal = 42;
console.log("Decimal:", decimal); // Output: Decimal: 42

// Hexadecimal Literal(Base 16)
let hex = 0xFF;
console.log("Hexadecimal:", hex); // Output: Hexadecimal: 255

// Octal Literal(Base 8)
let octal = 0o77;
console.log("Octal:", octal); // Output: Octal: 63

// Binary Literal(Base 2)
let binary = 0b1010;
console.log("Binary:", binary); // Output: Binary: 10

// ================================
// 2. Floating-Point Literals
// ================================

// Floating-point literals can be written in decimal or exponential notation.
let float1 = 3.14;
console.log("Floating-point Decimal:", float1); // Output: Floating-point Decimal: 3.14

let float2 = -0.05;
console.log("Floating-point Exponential:", float2); // Output: Floating-point Exponential: -0.05

let float3 = .5; //Valid but avaoid for readability
console.log("Floating-point without leading zero:", float3); // Output: Floating-point without leading zero: 0.5

let float4 = 5.; //Valid but avaoid for readability
console.log("Floating-point without trailing zero:", float4); // Output: Floating-point without trailing zero: 5

// Exponential Notation
let exp1 = 1.5e3; // 1.5 * 10^3
console.log("Exponential Notation:", exp1); // Output: Exponential Notation: 1500

let exp2 = 2.5e-2; // 2.5 * 10^-2
console.log("Exponential Notation (Negative Exponent):", exp2); // Output: Exponential Notation (Negative Exponent): 0.025

let exp3 = 2E10; // 2 * 10^10
console.log("Exponential Notation (Uppercase E):", exp3); // Output: Exponential Notation (Uppercase E): 20000000000

let exp4 = 3.5e+2; // 3.5 * 10^2
console.log("Exponential Notation (Positive Exponent):", exp4); // Output: Exponential Notation (Positive Exponent): 350

