//When Step 2 depends on Step 1's result
// you must run them sequentially

function apiCall(name){             //create a function
    return new Promise(function(resolve){       //reutrn a function which is resolved which will wait for 1000ms
        setTimeout(function(){
            resolve(name, "200 Ok");
        }, 2000)
    })
}

async function sequentialTest() {       //create a async function
    console.log("Starting of test");
    let start = Date.now();             //Date.now() will give the current time including milliseconds

    let r1 = await apiCall("login");    //calling function
    console.log(r1);

    let r2 = await apiCall("Dashboard");
    console.log(r2);

    let r3 = await apiCall("Report");
    console.log(r3);

    console.log("Time: ~" + (Date.now() - start) + "ms");
}

sequentialTest()            //calling async function, it will run the code sequentially one after another

//As javascript is asyncronous in nature and all the automation is asyncronous we use async/await in automation
