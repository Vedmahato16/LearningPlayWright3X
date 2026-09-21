//An abstract class act as a template for required methods/functions
//We cannot create object of an abstract class
//Abstract methods has No body
//every child class which extends the abstract class must provide a version of the abtract method

abstract class BaseTest{
    protected testname :string;

    constructor (testName:string){
        this.testname = testName;
    }

    abstract setup():void;      //abstract methods dont have a body
    abstract execute():void;
    abstract teardown():void;
    abstract loan():void;

    loan1(): void{
        console.log("Hi");
    }
}

class UITest extends BaseTest{
    setup(): void {
        console.log( "Setup: Launch Browser")
    }
    execute(): void{
        console.log("Execute: Click button, fill forms")
    }
    teardown(): void {
        console.log("Teardown: Close browser")
    }
    loan(): void {
        console.log("GIVE LOAN")
    }

}

//new BaseTest()      //not allowed as we cannot create an instence of a abstract class

let run = new UITest("Test");
run.setup();
run.execute();
