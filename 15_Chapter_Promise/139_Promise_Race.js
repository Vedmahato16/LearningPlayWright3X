//In Promise.race() we give two conditions, which ever condition gives the response first only that condtion is considered

let fastServer = new Promise(function(resolve){
    setTimeout(function(){
        resolve("Fast 1000s")
    }), 1000
})

let slowServer = new Promise(function(resolve){
    setTimeout(function(){
        resolve("Fast 500s")
    }), 5000
})

Promise.race([fastServer, slowServer]).then(function(winner){
    console.log("Winner:" + winner);
})