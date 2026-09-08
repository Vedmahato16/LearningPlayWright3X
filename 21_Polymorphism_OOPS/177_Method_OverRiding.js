//Polymorphism : means Many forms
//In object-oriented programming, it allows the same method or operation to behave differently depending on the object that is using it.
//Method Overriding : functions with same name on different inherited classes

class BaseTest{
    setup(name){
        console.log("base: Open Browser " + name);
    }

}

class APIPage extends BaseTest{
    setup(){
        console.log("APITest: Open Browser");
    }
}

let test = new APIPage();
test.setup();           //as test object is created for APIPage class, it calls the function from APIPage class
test.setup("Test")  

let test2 = new BaseTest();
test2.setup("base");


// Types of Polymorphism
// JavaScript supports TWO types of polymorphism. Understanding the difference helps you know
// when and how to use each one.
// . Runtime Polymorphism (Method Overriding)
// . Compile-Time Polymorphism (Method Overloading) -> NOT Supported in JS