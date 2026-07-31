// =================================
// 3. Numeric Literals - Part 2
// ================================ 

let million = 1_000_000; // Using underscores for readability
console.log("Million:", million); // Output: Million: 1000000

let binarySep = 0b1010_1010; // Using underscores in binary literals
console.log("Binary with underscores:", binarySep); // Output: Binary with underscores: 170

let hexSep = 0xFF_FF_FF; // Using underscores in hexadecimal literals
console.log("Hexadecimal with underscores:", hexSep); // Output: Hexadecimal with underscores: 16777215


// ---------------------------------------
// 4. BigInt Literals
// ---------------------------------------

let bigInt1 = 1234567890123456789012345678901234567890n; // BigInt literal
console.log("BigInt:", bigInt1); // Output: BigInt: 123456789012345678901234567890123

let bigInt2 = BigInt("1234567890123456789012345678901234567890"); // Using BigInt constructor
console.log("BigInt using constructor:", bigInt2); // Output: BigInt using constructor: 1234567890123456789012345678901234567890

let bigFormNum = BigInt(42); // BigInt from a number
console.log("BigInt from number:", bigFormNum); // Output: BigInt from number: 42n
console.log(typeof bigInt1); // Output: bigint

// ---------------------------------------
// 5. Special Numeric Values
// ---------------------------------------

let infinityValue = Infinity;
console.log("Infinity:", infinityValue); // Output: Infinity: Infinity
console.log(typeof infinityValue); // Output: number
console.log("1 / 0:", 1 / 0); // Output: 1 / 0: Infinity
console.log("-1 / 0:", -1 / 0); // Output: -1 / 0: -Infinity


// -Infinity Value
console.log("-Infinity:", -Infinity); // Output: -Infinity: -Infinity

// NaN (Not-a-Number) Value - Results of invalid math
let notANumber = NaN;
console.log("NaN:", notANumber);
console.log(typeof notANumber); // Output: number
console.log("NaN:", NaN); // Output: NaN: NaN
console.log("0 / 0:", 0 / 0); // Output: 0 / 0: NaN
console.log("Hello * 10:", "Hello" * 10); // Output: Hello * 10: NaN
console.log(typeof NaN); // Output: number (this is a known quirk in JavaScript)

