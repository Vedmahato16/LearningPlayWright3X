/*
public = accessible everywhere
private = accessible only inside the class
protected = accessible inside class and subclasses
*/

/*
. TypeScript has three access modifiers that control WHO can access class members.
. JavaScript only has public (default) and #private (ES2022).
. TypeScript adds protected > which JavaScript completely lacks.
. public means accessible everywhere inside the class, in child classes, and from outside. This
is the default.

. private means accessible ONLY inside the class where it's defined. Not even child classes can
access it. Enforced at COMPILE time only.
. protected means accessible inside the class AND in child classes, but NOT from outside.
Perfect for Page Object Model ,BasePage can have protected methods that child pages use, but
test files cannot access directly.
*/

class APIClient{
    public baseURL : string;
    private apikey : string;
    protected timeout : number

    constructor (baseURL: string, apikey : string, timeout : number){
        this.baseURL = baseURL;
        this.apikey = apikey;
        this.timeout = timeout;
    }

    private getAuthHeader() : string{
        return "Bearer " + this.apikey;
    }

    public sendRequest(path:string): void{
        console.log("GET "+ this.baseURL + path);
        console.log("AUth "+ this.getAuthHeader());
        console.log("timeout "+ this.timeout + "ms");
    }
}

class UserAPIClient extends APIClient{
    getUser():void{
        console.log("Fetching users(timeout:" + this.timeout ); //here 'this' has access to - baseURL, sendRequest() & timeout -> Public and protected
        console.log("URL: "+ this.baseURL +"/users")
    }
}

let key = new UserAPIClient("http://vwo.com", "/api/", 2020)
key.sendRequest("/key"); //'key' object has only access to public values
//key.        //Here key object has access baseURL, getUser() & sendRequest() -> only Public 