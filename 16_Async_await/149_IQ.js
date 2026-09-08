//1

async function sayHello() {
    return "Hello, QA";
}

sayHello().then(function(msg){
    console.log(msg);
});

//2

async function getStatus() {
    let status = await Promise.resolve(200);
    console.log("Status code: " + status);
}

getStatus();

//3

async function testFlow() {
    let step1 = await Promise.resolve("Opened Browser")
    console.log(step1);

    let step2 = await Promise.resolve("Clicked login")
    console.log(step2);

    let step3 = await Promise.resolve("Verified Dashboard")
    console.log(step3);
}

testFlow()

//4

async function riskyTest() {
    try{
        let data = await Promise.reject("Element not found");
        console.log(data);
    }
    catch(err){
        console.log("Test Failed" + err)
    }
}

riskyTest();

//5

async function apiTest() {
    try{
        let response = await Promise.resolve({ status: 201, body: "Creative" })
        console.log("Status:" , response.status);
        console.log("Body:", response.body)
    } catch(err){
        console.log("Error:" , err);
    } finally{
        console.log("Test completed!");
    }   
}

apiTest();

//6

console.log("A");

async function test() {
    console.log("B")
    await Promise.resolve();
    console.log("C");
}

test();
console.log("D")