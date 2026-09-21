interface TestHook{
    (testName: string) : void;          //Annymous function - functio0n without name 
}

let beforeEachHook : TestHook = function(testName){     //function declaration
    console.log("[Before] Setting up: ", testName);
}

let afterEachHook : TestHook = function(testName:string) : void{
    console.log("[After]: Tearing down: ", testName);
}

beforeEachHook("Login Test!");              //function calling