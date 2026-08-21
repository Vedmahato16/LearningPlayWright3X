// Null Coalescing Operator (??)
// The null coalescing operator is used to provide a default value for null or undefined values.
let a = null;
let b = a ?? "default"; // If a is null or undefined, assign "default" to b
console.log(b); // Output: "default"

let c = undefined;
let d = c ?? "default"; // If c is null or undefined, assign "default" to d
console.log(d); // Output: "default"

let e = "value";
let f = e ?? "default"; // If e is null or undefined, assign "default" to f
console.log(f); // Output: "value"

let api_response = null;
let response_code = api_response ?? "{}" ;
console.log(response_code); // Output: "{}"

