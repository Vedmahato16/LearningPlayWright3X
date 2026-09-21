//Interfaces are generally used in API Response

interface APIResponse {
    statusCode: number;
    body:string;
    header?:object;         //by using '?' to a variable it becomes a NON MANDATORY/optional value, and while creating a 
    responseTime: number;
}

let responseData : APIResponse = {
    statusCode: 200,        //here we excluded the header without any arror
    body:"{}",
    responseTime: 200
}

console.log("Status: " , responseData.statusCode);
console.log("Body: ", responseData.body);

let responseData2 : APIResponse = {
    statusCode : 200,
    body: "{}",
    header : {},
    responseTime : 200
}

console.log("Header: ", responseData2.header)