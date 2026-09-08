//Unless of executing all the async function one after another we can execute them all at once and verify the collective output

function apiTest(name){
    return new Promise(function(resolve){
        setTimeout(function(){
            resolve(name + " 200 OK");

        }, 1000)
    })
}

async function normalTest() {
    console.log("Test Execution start");
    let start = Date.now();

    let [r1, r2, r3] = await Promise.all([      //Here all the functions will run parallelly adn will be executed for 1000ms
        apiTest("Auth Service"),
        apiTest("User Service"),
        apiTest("Payment Service")
    ])

    console.log(r1)
    console.log(r2)
    console.log(r3)

    console.log("Time: ~" + (Date.now() - start) + "ms" );
    
}

normalTest();