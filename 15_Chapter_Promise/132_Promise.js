//Promise
//A Promise is an object that represents the eventual result of an asynchronous operation.
/*
States of a Promise:
A Promise can be in one of these states:
- Pending: operation is still running
- Fulfilled: operation succeeded
- Rejected: operation failed
*/

let order = new Promise(function(resolve, reject){

    let foodReady = true;
    if(foodReady){
        resolve("Pizza is delivered!");
    }
    else{
        reject("Order is cancelled!");
    }
});

console.log(order); 