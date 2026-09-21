enum HTTPMethod {
    geto = "GET",
    posto = "POST",
    puto = "PUT",
    deleto = "DELETE"
}

function sendRequest(method: HTTPMethod, endpoint:string) :void{
    console.log(method + " " + endpoint + " -> 200 OK");
}

sendRequest(HTTPMethod.geto, "/api/users");
sendRequest(HTTPMethod.puto, "/api/user");