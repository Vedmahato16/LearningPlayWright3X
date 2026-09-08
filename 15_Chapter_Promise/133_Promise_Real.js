let apiCall = new Promise(function(resolve, reject){
    resolve({Status : 200, body : "User data"})     //Object is created only for resolve status
})

apiCall.then(function(response){        //then keyword is used with promise is resolved successfully
    console.log(response);
    console.log(response.Status);
    console.log(response.body);
})