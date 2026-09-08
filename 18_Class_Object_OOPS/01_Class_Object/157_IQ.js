class APIclient{
    constructor(baseURL){
        this.baseURL = baseURL;
    }
    get(path){
        return this.baseURL + path;
    }
}

let staging = new APIclient("www.staging.com");
let prod = new APIclient("www.prod.com")

console.log(staging.get("/user"));
console.log(prod.get("/pUser"))