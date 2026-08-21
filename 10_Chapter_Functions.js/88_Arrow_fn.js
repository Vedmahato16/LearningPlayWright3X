//Arrow Function
//If you want to make a normal function to a arrow function -> Remove the keyword function, remove the keyword return, remove the curly braces 

//Function as expression
let greet = function(name){
    return `Hello, ${name}`;
}

//Arrow function
let greet1 = (name1) => `Hello, ${name1}`;      //Lazy version of function 

console.log(greet("Chanda"));
console.log(greet1("Munda"));