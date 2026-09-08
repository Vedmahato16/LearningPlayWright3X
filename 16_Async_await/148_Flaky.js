//Flaky testcase - the testcase execution which are inconsistent in nature

let attempt = 0;

function falkyAPI(){
    attempt++;
    if (attempt <=3){
        return Promise.resolve("Attempt: " +attempt + " Success");
    }
    return Promise.reject("Attempt: " + attempt + " Failed");
}

async function retryTesting(maxRetries) {
    for (let i=0; i<maxRetries;i++){
        try{
            let result = await falkyAPI();
            console.log("Pass Promise, i will exit" + result)
        }
        catch(error){
            console.log("Fail Promise" , error);;
        }
    }
}

retryTesting(5)