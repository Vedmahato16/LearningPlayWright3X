//API example with return

function getStatus(code){
    if(code >= 200 && code < 300) return "Success";
    if(code >= 300 && code < 400) return "Client error"
    if(code >= 500) return "Server error";
}

console.log(getStatus(202));
console.log(getStatus(501));
console.log(getStatus(303));

//example without return statement

function logTest(name){
    console.log(`Hello ${name}`);   //No return statement
}

logTest("My name is Sunita");

// entire array can be used in return statement

function aa(){
    return [2,2,4,5,8,2];
}
