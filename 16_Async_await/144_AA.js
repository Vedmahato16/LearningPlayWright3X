async function getTestResult() {        //async has responsibility that it will have a promises
    return "Pass"                       //async function always have promise
    
}

getTestResult().then(function(result){      //then() is used as it returns a promise which is resolved
    console.log(result)                     //any async function() which we think can do a promise we use then()/catch()
})


//whenever a promise is called inside a async function, the promise should be with await
//mouse hover on
