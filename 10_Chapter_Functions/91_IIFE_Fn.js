//IIFE - Immediately Invoked Function Expression
//They dont need to be called as it calls itself

//General Fn
function name1(){
    console.log("Hi");
}

name1();

//Function with expression witout function name
//IIFE
(function (){
    console.log("Anonymous Function");
})();           //this function calls itself


//Arrow function Crazy
(() => {
    console.log("Anonymous Arrow Function");
}) ();