//Primitive types

let name: string = "John";
let age:number = 123;
let pi:number = 3.14;
let distence_to_moon:number = 234245354343543;

let isActive:boolean = true
let nothing:null = null;
let notDefined:undefined = undefined;

//Arrays
let number:number[] = [1,2,3];
let names:Array<string> = ["John", "Albert"];

//Any - when datatype is not sure (avoid to use if possible)
let anything:any = "Hello"

//unknown - when datatyp is not known (avoid using it, safer than any)
let unknown:unknown = "not known";

let message: string = "Hello, TypeScript!";
let count: number = 42;

console. log("Message:", message);
console.log("Count:", count);
console.log("Is Active:", isActive);