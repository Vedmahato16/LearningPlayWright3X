let statusCode = 303;

let category = statusCode < 300 ? "Success" :
    statusCode < 400 ? "Redirect" :
        statusCode < 500 ? "Client Error:" : "Server Error";

console.log(`status ${statusCode} : ${category}`);



