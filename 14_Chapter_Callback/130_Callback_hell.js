//CALLBACK HELL or Pyramid of Doom
//Callback hell is a situation in JavaScript where you nest multiple callbacks inside one another, making the code hard to read, maintain, and debug.
//
/*
The code becomes deeply nested like this:

callback inside callback inside callback
indentation keeps increasing
logic becomes difficult to follow
error handling becomes messy
debugging becomes painful
*/
function openBrowser(callback) {
    console.log("opening the browser");
    setTimeout(function () {
        console.log("Step 1 - browser starting ... ");
        callback();
    }, 500);

}

function goToLoginPage(callback){
    setTimeout(function () {
        console.log("Step 2: Login page loaded");
        callback();
    }, 500);
}

function enterCredentials(callback) {
    setTimeout(function () {
        console.log("Step 3: Credentials entered");
        callback();
    }, 500);

}

function clickLogin(callback) {
    setTimeout(function () {
        console.log("Step 4: Login button clicked");
        callback();
    }, 500);

}

openBrowser(function(){
    goToLoginPage(function(){
        enterCredentials(function(){
            clickLogin(function(){
                console. log("Test is Complete!")
            })    
        })
    })

})

//In automation to perform contineous action it require to write code like this.
//This works, but it is hard to read and maintain.
/*Instead of nested callbacks, use:
- Promises
- async/await
*/