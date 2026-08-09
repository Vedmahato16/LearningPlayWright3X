//There are many ways to take input from user and the following menthod is one of them.
//This menthod is should NOT be used for taking inputs as there are other simple ways.

const readline = require("readline");

const rl =readline.createInterface({
    input: process.stdin,
    output: process. stdout

})

rl.question("Enter a number :", (input) =>{
    let num = Number(input);

    if(num%2 === 0){
        console.log(num + " is Even");   
    } else {
        console.log(num + " is Odd");
    }

    rl.close();

});

// to run this code open terminal and type -> node 07_Chapter_User_Inputs/49_NodeUI.js
