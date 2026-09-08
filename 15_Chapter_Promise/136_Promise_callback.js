function openBrowser(){
    return new Promise(function(resolve) {
        // time 15, 10
        resolve("Browser has been opened!");
    })
}

function goToLogin() {
    return new Promise(function (resolve) {
        resolve("Login page loaded");
    });
}

function enterCredentials() {
    return new Promise(function (resolve) {
        resolve("Credentials entered");
    });
}

function clickLogin() {
    return new Promise(function (resolve) {
        resolve("Logged in successfully");
    });
}

openBrowser().then(function(msg){       //parent fucntion is called
    console.log("Step 1", msg);
    return goToLogin();                 //2nd function is called
}).then(function(msg){
    console.log("Step 2", msg);
    return enterCredentials();          //3rd function is called
}).then(function(msg){
    console.log("Step 3", msg);
    return clickLogin();                //4th function is called
}).then(function(msg){                  //executes if 4th function returns success
    console.log("Step 4", msg);
}).catch(function(error){               //executes if 4th function is failed
    console.log("Error:", error);
}).finally(function(){                  //executes anyhow
    console.log("Done Execution");
});

//this approach of using then() catch() finally() resolves the problem of callback hell/Pyramid of Doom
// as promise recolves all the nested function and carries the function one after another
// all promise() have a condition with true/false which only move to next once its success
// as there are too many then() in above code, to overcome async() is introduced