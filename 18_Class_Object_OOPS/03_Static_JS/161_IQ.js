class TestRunner{
    static totalTest = 0;
    static passcount = 0;

    constructor(name, passed){
        this.name = name;
        TestRunner.totalTest++;
        if(passed){
            TestRunner.passcount++;
        }
    }

    non_static_display(){
        return this.name
    }

    static summary(){
        return TestRunner.passcount + "/" + TestRunner.totalTest + "Passed"
    }
}

new TestRunner("login", true)
new TestRunner("Signup", false)
new TestRunner("cart", true)
new TestRunner("checkout", true)

console.log(TestRunner.summary())   //3/4Passed