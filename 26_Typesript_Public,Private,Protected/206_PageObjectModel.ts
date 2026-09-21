class BasePage{                     // This is the common page class for all pages.
    protected baseURL: string;      //in basePage all are protected as only child have access to it

    constructor (url:string){
        this.baseURL = url;
    }

    protected navigate (path:string):void{
        console.log("Navigating to:" + this.baseURL + path);
    }

}

class loginPage extends BasePage{   //This is a specific page object for the login page.
    constructor (){
        super ("https://app.staging.com")        //this value goes to the parent contructor
    }

    login(user:string):void{
        this.navigate("/login");
        console.log("Typing " + user + " into #username");
        console.log("clicking #login btn");
    }
}

let page = new loginPage();
page.login("admin");

/* This is the actual POM method:
- page object holds the logic
- test just calls page.login("admin")

*/

//Real Playwright POM example
class BasePage1 {
    protected baseURL: string;

    constructor(url: string) {
        this.baseURL = url;
    }

    protected navigate(path: string): void {
        console.log("Opening URL: " + this.baseURL + path);
    }
}

class LoginPage extends BasePage1 {
    constructor() {
        super("https://example.com");
    }

    async login(username: string, password: string): Promise<void> {
        this.navigate("/login");
        console.log("Enter username: " + username);
        console.log("Enter password: " + password);
        console.log("Click login button");
    }
}

const loginPage1 = new LoginPage();
loginPage1.login("admin", "admin123");