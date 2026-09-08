"use strict";
//Install TS - Open terminal and enter these codes
//1. npm install -g typescript ts-node
//2. tsc --version
//3. tsc --init
//run any TS code using code
//1. tsc Helloworld.ts --ignoreconfig
//this will convert the ts code to JS and create a new js file to compile.
//use code to execute
//ts-node 22_Typescript/178_TS_Basics.ts
//In Type scrpit we use datatype for all the variables
//Code using JS
// let Testname = "Login test"
// function add(a,b){
//     return a+b;
// }
//code in TS
let testName1 = "Login Test"; //as we store string into varialble we add datatype for it
function add_ts(a, b) {
    return a + b;
}
console.log(add_ts(3, 5));
