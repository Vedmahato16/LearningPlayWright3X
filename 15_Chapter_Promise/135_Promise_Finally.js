let apiCall = new Promise(function(resolve, reject)

)

apiCall.then(function(data){        //resolve
    console.log(data);
}).catch(function(error){           //reject
    console.log(error);
}).finally(function(){
    console.log("I will be executed anyhow!")       //this block will be executed wether the condition is resolve or rejected

})