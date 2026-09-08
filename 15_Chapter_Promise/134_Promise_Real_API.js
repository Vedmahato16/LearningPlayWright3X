let apiCall = new Promise(function(resolve, reject){
    //I will make call....
    reject("Error 500");
})

apiCall.then(function(response){
    console.log(response);
}).catch(function (error){
    console.log(error)
})

// .catch() runs only when the promise is rejected
// .then() is completely skipped

//while working with API calls, in automation, in case of asyncronous we run other part of code 