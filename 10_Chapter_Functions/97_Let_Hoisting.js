//Let Hoisting

// console.log(userName);      //Not allowed 
// let userName = "Dutta";
// console.log(userName);

console.log(lastName);          //Not allowed
const lastName = "Giri"
console.log(lastName);

/*var: hoisted and initialized as undefined
let/const: hoisted but not initialized. So we get reference error
Function declarations: can usually be called before their definition
*/

