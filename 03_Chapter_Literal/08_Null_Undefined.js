// =================================
// Topic: Null vs Undefined in JavaScript
// =================================

/* 
    SIMPLE Definition:
    1. Null -> It is an assignment value. It can be assigned to a variable 
    as a representation of no value.
    - A variable exists, but.the.developer .explicitly .assigns.
    "no. value" . or. "empty".
    It is intentional absence of any value.

    2. Undefined -> It means a variable has been declared but has not yet 
    been assigned a value.
    - A variable exists, but it has not been assigned any value yet.
    JavaScript itself sets this automatically.

*/

// UNDEFINED EXAMPLES
let userName; // variable declared but not assigned any value
console.log(userName); // Output: undefined
console.log(typeof userName); // Output: undefined

function greet() {
    // no return statement
}
console.log(greet()); // Output: undefined

let x;
x=10;
console.log(x); // Output: 10

// NULL EXAMPLES
let profilePicture = null; // variable explicitly assigned null
console.log(profilePicture);
console.log(typeof profilePicture); // Output: object (this is a known quirk in JavaScript)
