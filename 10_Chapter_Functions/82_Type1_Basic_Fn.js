// Type 1 : Basic - NO Arguement & NO Return type
// Return is Undefined

//Define
function greet(){
    console.log("Hi");
}

//Call
greet();        //Op: Hi
greet();        //Op: Hi

let output = greet()
console.log(output);        //op: Undefined (as there is not return from function)

//------------------------------------------
//Real use
function browser(){
    console.log("Open browser");
    //Write code to open a browser
}

browser();

console.log("------------------------------------")
//-------Difference in console.log and return--------------------
//Console.log - print to terminal
//return - send value back to caller

//Example
function addlog(a, b){
    console.log(a + b);         //prints but returns nothing
}

function addReturn(a, b){
    return a + b;               //Gives value back to function
}

let x = addlog(2, 4);           //prints command in the function only
console.log(x);                 //op: undefined as no return statement
let y = addReturn(4, 6);        //Executes the command inside the function and return a value
console.log(y);                 //Return value will be printed here


/*                 | console.log                | return
Purpose            | Debug/Display              | pass value out
output goes to     | terminal/browser console   | Caller variable
Function value     | Undefined                  | The returned value
stops function?    | no                         | Yes - exits immediatly

*/