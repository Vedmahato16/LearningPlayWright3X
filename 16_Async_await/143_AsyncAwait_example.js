//Solution to the promise callback function from program 136 using chaining then() using async and await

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

async function runLoginFlow() {
    let msg1 = await openBrowser();
    console.log("Step 1:" , msg1);

    let msg2 = await goToLogin();
    console.log("Step 2:" , msg2);

    let msg3 = await enterCredentials();
    console.log("Step 3:" , msg3);

    let msg4 = await clickLogin();
    console.log("Step 4:", msg4);
}

runLoginFlow()

