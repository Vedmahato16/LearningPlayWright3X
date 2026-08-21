//Hoisting
// Calling a function before assigning it

console.log(p);     //Undefined //called a variable before assign
var p = "Vedic";
console.log(p);

/* Hoisting in JavaScript is the behavior where declarations are
 processed before code execution, as if they were moved to the 
top of their scope. */

//Above statement treated by Javascript like
var p;      //JS adds this line
console.log(p);
var p = "Sanju";
console.log(p);

//Function declaration are also hoisted

sayHello(); // Hello //It calls the function aty the top and executes it

function sayHello() {
  console.log("Hello");
}


//Ideally, we should get an error as we call a variable which statement is not aware of
//but, because of hoisting no error is thrown and JS code brings the variable at top and then executes the code



