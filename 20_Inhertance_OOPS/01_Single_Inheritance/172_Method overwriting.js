//Method overwriting - It happens when parent class and child class both have function/method with same name

class BaseTest{
    setup(){
        console.log("Base: Open Browser")
    }
}

class APITest{
    setup(){
        console.log("APITest: Open Browser")
    }
}

let test = new APITest()
test.setup();       //here method for which the object 'test' is created will be executed

//method overloading - have knowledge on this concept also