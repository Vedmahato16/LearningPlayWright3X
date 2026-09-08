let checkAuth = Promise.resolve("Auth Ok")      //Promise created immediately
let checkDB = Promise.resolve("DB Ok")          //promise which is already resolved
let checkCache = Promise.resolve("Cache Ok")

Promise.all([checkAuth, checkDB, checkCache]). then(function(result){       // all the promise are kept in an array
    console.log("All checks: ", result)                 //as all the promises are passed then() is executed
})

//Promise.all() - waits for all the promises to finish and returns an array



Promise.all([
    Promise.resolve("Ok"),      //immediately Pass
    Promise.reject("DB down"),  //immediately fail
    Promise.resolve("OK2")      //immmediately Pass
])
    .then(function(r){console.log(r);})     
    .catch(function(error){     //as all the promises are not passed, catch() is exeuted as complete promise.all() is failed
        console.log(error)
    });