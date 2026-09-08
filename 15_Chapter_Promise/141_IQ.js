Promise.resolve("Quick Win").then(function(msg){
    console.log(msg);
})

Promise.reject("Quick loss").catch(function(msg){
    console.log(msg);
})

//----------------------------------------------------

let t1 = Promise.resolve("Login: Pass");
let t2 = Promise.resolve("Search : Pass");
let t3 = Promise.resolve("logout: Pass");

Promise.all([t1, t2, t3]).then(function(result){
    console.log(result);
})

//-----------------------------------------------------

let t4 = Promise.resolve("Pass")
let t5 = Promise.reject("Fail")
let t6 = Promise.resolve("Pass2")

Promise.all([t4, t5, t6]).then(function(r){
    console.log("All:" + r);
}).catch(function(err){
    console.log("Stop:"+ err);
})

//-----------------------------------------------------------

Promise.allSettled([            //waits for all promises to finish, whether they succeed or fail.
    Promise.resolve("API 200"),
    Promise.reject("API 500"),
    Promise.resolve("API 201")
]).then(function(results){
    console.log(results)        //it stores array of objects
    results.forEach(function(r){
        let val = r.status == "fulfilled" ? r.value : r.reason;
        console.log(r.status + '->' + val);
        
    })
    
})

/*
Promise.allSettled() waits for all promises to finish, whether they succeed or fail.
It does not reject if any one of them fails.
Instead, it returns an array of objects like:

[
  { status: "fulfilled", value: "API 200" },
  { status: "rejected", reason: "API 500" },
  { status: "fulfilled", value: "API 201" }
]

*/

