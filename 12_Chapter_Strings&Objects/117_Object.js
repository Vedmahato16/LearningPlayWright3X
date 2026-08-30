//An object in JavaScript is a collection of related data and functionality stored as key-value pairs.

let student1 = { name: "Amit", age : 65}
let student2 = { name: 'Pramod'}    //using single quote ''
let student3 = { name: "Vedic", age: 32, phone: 12345}

//Access the object
console.log(student1.name)
//OR
console.log(student2["name"])

//keys are case sensitive
let a2 = { status: "Pass", Status: "Fail"}

console.log(a2["status"]);
console.log(a2["Status"]);

//Objects pointing to same value are referenced

let a = {status2 : "Pass"}
let b = a;      //b references a
b.status2 = "Fail"
console.log(a.status2);     //as b references a, so if we change value of b it impacts a
console.log(b.status2);     //as value on b is changed. a and b both are pointing to same values

//two objects are never same

let c = { Doll: "Jasmine"}
let d = { Doll: "Jasmine"}

console.log(c === d);

//Difference between JSON and Object
const t_Json = {
    "name" : "pramod",      //keys are inside double quote ""
    "age" : 10
}
console.log(t_Json);

const t_js = {
    name : "Vedic",         //keys are not inside double quote
    age : 12
}
console.log(t_js)





