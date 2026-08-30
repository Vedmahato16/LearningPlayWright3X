//Call by value

let a = 10;
let b = a;
b = 99;
console.log(a); //value of a will remail same as value inside the variable is intact
console.log(b); //value of b is changes as we change the value of it

//Call by value is followed by primitive data type: Number, string, boolean, null, undefined 

//Call by reference

let a1 = { status : "Pass"};
let b1 = a1;
b1.status = "Fail";
console.log(a1);    //value of a1 will change is b is changed which reference to a
console.log(b1);    //value of b is changed

//Call by reference is followed by : Objects, arrays, Function
