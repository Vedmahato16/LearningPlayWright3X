console.log("Confusing comparison with JavaScript ")

// Null and Undefined

console.log(null == undefined); // Output: true (loose equality, both are considered equal)
console.log(null === undefined); // Output: false (strict equality, different types: null vs undefined)

console.log(null == 0); // Output: false (loose equality, null is not equal to 0)
console.log(null === 0); // Output: false (strict equality, different types: null vs number)

console.log(null > 0); // Output: false (null is treated as 0 in numeric comparison)
console.log(null < 1); // Output: true (null is treated as 0 in numeric comparison)
console.log(null >= 0); // Output: true (null is treated as 0 in numeric comparison, null is actually something more than 0 )

console.log(null == 0 || null > 0); 
