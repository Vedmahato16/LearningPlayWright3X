//6 Aug 2026

greet("Alice")      //We can use function and initialize later with no error

function greet(name){
    console.log("hi");
    return `Hello ${name}`
}

sayHi("Bob");       //Type error : sayHi() is not a function. we cannot use a function which is declared as expression

const sayHi = function(name){
    console.log(name)
}
