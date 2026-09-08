class TestRunner{
    static totalTests = 0;      //static variables are specific to class only
    static passcount = 0;

    constructor(name, passed){
        this.name = name;
        TestRunner.totalTests++;
        if(passed){
            TestRunner.passcount++;
        }
    }
}

let t1 = new TestRunner("LoginTest" , true)
let t2 = new TestRunner("signUp" , false)
let t3 = new TestRunner("dashboard" , true)
let t4 = new TestRunner("supportTest" , true)

console.log(TestRunner.totalTests);     //static value are called using the reference of class name
console.log(TestRunner.passcount);

console.log(t1.totalTests);         //undefined - as static property belongs to a class so we cannot call it using a object of a class
