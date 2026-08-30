// General expression
//Define
function validateStatusCOde(status){            //These expreassions are commonly used in Playwright
    if(status >=200 && status <= 300){
        console.log("Request is fine.");
    }
}

//Function as expression
const validateStatusCode2 = function(status){
    if(status >=200 && status <= 300){
        console.log("Request is fine.");
    }
}

//Arrow function

const validateStatus3 = (status) => {           //These expreassions are commonly used in Playwright
    if(status >=200 && status <= 300) {
        console.log("Request is fine")
    }
}

//Callling
validateStatusCOde(202);
validateStatusCode2(240);
validateStatus3(201);
