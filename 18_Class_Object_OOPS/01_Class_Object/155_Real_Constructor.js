class TestCase{

    constructor(name,status, priority){
        this.Tname = name;          //'this' refers to the object called
        this.Tstatus = status;
        this.Tpriority = priority;
    }

    display(){
        console.log(this.Tname + " -> " + this.Tstatus + " -> " + this.Tpriority)
    }
}

const loginTest_Ref = new TestCase("Login Test", "Pass", "P0");
const signUpTest_ref = new TestCase("Sign up Test", "Fail", "P1");

loginTest_Ref.display();
signUpTest_ref.display();