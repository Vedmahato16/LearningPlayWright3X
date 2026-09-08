let unknown:unknown = "Hello";

if(typeof unknown === "string"){
    console.log("Hi")
}

//while creating a variable the datatype was unknown, but as we assigned it to a string, unknown datatype has been changed to string

let message: string = "Hello";
let username: string;
let userId: number;

//we can keep the variable with datatype as blank

// Function annotations
function greet(name: string): string {
return `Hello, ${name}!`;

}

console.log(greet("Suraj"))

// Arrow function annotations
const multiply = (a: number, b: number): number => a * b;

//Object annotation
let user : {name:string; age:number} = {
    name: "John",
    age: 30
};

//functions
function sayHello(msg:string):void{
    console.log(msg);
}

//function with annotation - template literal
function great(name:string): string{
    return `Hello ${name}`;
}

