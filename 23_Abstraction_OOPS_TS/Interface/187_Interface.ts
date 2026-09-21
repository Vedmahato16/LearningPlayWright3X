//Abstraction is achieved using 3 concepts:
// 1. Interface
// 2. ENUMs
// 3. Abstract class

//Interface - In TypeScript, an interface is a contract that defines the shape of an object—its properties and methods—without providing implementation. 
// It ensures type safety, consistency, and better code readability by enforcing that objects or classes adhere to a specific structure.

//normal Javescript can have objects which may not follow any template or contract
//example:

const user = {          //object have 3 parameters
    name : "John",
    age  : 30,
    email: "John@test.com"
}

const user2 = {         //object have 2 parameters
    name : "Lexie",
    email: "lexie@test.com"
}

const user3 = {         //object have 1 parameter
    name : "Lexie"
}

//same above object can be written into interface

interface User {
    name : string;
    age: Number;
    email: string;
}

const userT1 : User = {     //while creating an object we follow the same template which User interface have
    name : "John",
    age : 32,
    email: "John@test.com"
}

const userT2 : User = {
    name : "John2",
    age : 43,
    email : "John2@test.com"
}

const userT3 : User = {
    name : "John3",
    age : 23,
    email : "John3@gmail.com"
}


