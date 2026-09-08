Promise.allSettled([
    Promise.resolve("Test A Passed"),
    Promise.reject("Test B failed"),
    Promise.resolve("Test C Passed")
]).then(function(result){
    result.forEach(function(r,i){
        console.log("test" + (i+1)+ ":" , r.status, "-", r.value || r.reason);
    })
})

//check explaination with AI
//this not used much