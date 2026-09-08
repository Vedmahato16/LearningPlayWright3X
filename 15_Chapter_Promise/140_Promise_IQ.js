let p = new Promise(function(resolve, reject){
    resolve(42);
})

p.then(function(value){
    console.log("Answer:" + value);
})
console.log("---------------------------")
let q = new Promise(function(resolve, reject){
    reject(55);
});

q.catch(function(err){
    console.log("Error:" + err);
})

console.log("--------------------------")

//Run this code to have a new understanding on Promise

let w = Promise.resolve(5);     //resolve promise

w.then(function(value){         //callback recieves the value as 10
    return value * 2;
}).then(function(val){        //returning a value from .then() means that value becomes the resolved value of the next Promise in the chain.
    console.log("answer:"+ val )
})

//-------------------------------------------------------
//once declared value to a promise can be passed through multiple then() chains
Promise.resolve(1).then(function(da1){      
    console.log(da1);
    return da1 + 1;
}).then(function(da2){
    console.log(da2);
    return da2 + 2;
}).then(function(da3){
    console.log(da3);
})

//-------------------------------------------------------

Promise.resolve("Start").then(function(val){
     console.log(val);
     throw new Error("Broke at step 2");    //Here, the promise is rejected
}).then(function(val2){
    console.log("This code not executed");  //as the promise was rejected previously, this code will be skipped. A .then() only runs if the previous Promise is fulfilled successfully.
}).catch(function(val22){
    console.log("Caught:" + val22);         //rejected promise is caught here
})

//-----------------------------------------------------------

Promise.reject("Test Failed").
    then(function(data){
        console.log("Data:" + data);
    })
    .catch(function(err){
        console.log("Error:" , err);
    })
    .finally(function(){
        console.log("Clean up Done!");
    })

//-----------------------------------------------------------

