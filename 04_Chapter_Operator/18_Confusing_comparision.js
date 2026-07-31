// Rule of thumb

// == -> Loose equality comparison (performs type coercion)
// === -> Strict equality comparison (no type coercion, checks both value and type)

console.log("" == 0); // Output: true (loose equality, empty string is coerced to 0)
console.log("" === 0); // Output: false (strict equality, different types: string vs number)

console.log(0 == "0"); // Output: true (loose equality, string "0" is coerced to number 0)
console.log(0 === "0"); // Output: false (strict equality, different types: number vs string)

console.log("" == "0"); // Output: false (loose equality, both are strings but not equal)
console.log("" === "0"); // Output: false (strict equality, both are strings but not equal)


