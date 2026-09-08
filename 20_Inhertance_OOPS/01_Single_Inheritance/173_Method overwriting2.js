class BaseTest{
    constructor(){
        console.log("Parent class")
    }
    setup(){
        console.log("Base: open Browser");
    }
    teardown(){
        console.log("Base: Close browser");
    }
}

class UITest extends BaseTest{
    constructor(){
        super();        //Parent constructor is called
    }
    setup(){
        console.log("UITest: Open Browser")
    }
    teardown(){
        console.log("UITest: close Browser")
    }
}

let test = new UITest();
test.setup()