//4th Aug 2026

function add(a,b,c){
    return a+b+c;
}

let num = [3,6,8];          //even if we have more than 3 elements in an array function will only take first 3 values
console.log(add(...num));   //spread function

//----------------------------------------
//if we want to utilise all the elements of an array

function hasError(...codes){ //spread
    return codes.some(s => s >= 400);
}

let responseCode = [200, 300, 330, 201, 501, 500]
console.log(hasError(...responseCode));     //spread




