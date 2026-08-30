//String are sequence of characters
//Jav script provides many methods for string manupulation
//A string is a sequence of characters used to represent text


let url = "https://google.com";
let status = 'pass'
let message = `teemplate ${320} ms`     //Template literal

//single quote
let a = 'hello'     //JS does not defferentiate between single and double quote

//double quote
let b = "world"

//Template Literal
let name1 = "Alice"
let msg = `Hello ${name1} 2 + 2 = ${2+2}`

//Multiple
let report = `
Test: Login
Status: Pass
Duration: 320ms
`

console.log(string(200));   //Here, string is a class which converts any value into string
String(true);       //Op: "true"        //boolean value is converted into a string
String(null);       //op: "null"
String([4,6]);      //op: "[4,6]"       //string stores values in form of 