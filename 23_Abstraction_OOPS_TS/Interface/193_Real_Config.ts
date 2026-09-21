interface TestConfig {
    browser : string;
    headless : boolean;
    baseURL: string;
    timeout? : number;      //Non mendatory variable
    retries? : number;
}

let localConfig: TestConfig = {
    browser : "Chrome",
    headless : true,
    baseURL : "https://staging.com"
};

let ciConfig : TestConfig = {
    browser : "Firefox",
    headless : false,
    baseURL : "https://localhost:3000",
    timeout : 10000,
    retries : 3
}

console.log( "CI: ", ciConfig.browser, " | timeout", ciConfig.timeout);
console.log("Local: ", localConfig.browser, " | timeout", localConfig.timeout)  //timeout is Undefined

