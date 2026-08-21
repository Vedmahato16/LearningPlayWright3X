//var - its a function scoped means the value will only gets updated inside the function, globla variable wont be affected

var a = 10;
console.log(a);             //op: 10 (Global vairable)

function printHello(){
    console.log("Helloe Testing Academy");
    var a = 20;             
    console.log(a);         //op: 20
    if(true){
        var a = 30;
        console.log(a);     //op: 30
    }
    console.log(a);         //op: 30 : remained 30 as the var is function scoped 
}

printHello();
console.log(a);             //op: 10 as var is a function scoped


//Let - its a blocked scope means value of varaiable will be only be applicable inside a block
console.log("------------------------")
let b = 10;
console.log(b);

function printHi(){
    let b = 20;
    console.log(b);
    if(true){
        let b = 5
        console.log(b);
    }
    console.log(b)
}

printHi();
console.log(b);

//Difference
// let - let does not allow to have a re-declaration

// let c = 10;
// let c = 10;

//var - allow you to have re-declaration

var d = 11;
var d = 11;

//same variable name with different identifier is not possible
// var nn = "Vedic";
// let nn = "Vedic";   //Not Allowed

// let v1 = "Vedic"; 
// var v1 = "Vedic";       //Not allowed

// const pi = 3.14;
// pi = 3;                 //Assignment for const is Not allowed

const arr = [3,5,7];
arr.push(9);              //Allowed as a is an array, we can add values into array

arr = 5                   //Not allowed