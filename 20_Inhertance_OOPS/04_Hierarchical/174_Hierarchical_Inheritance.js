//Hierarchical Inheritance - One parent multiple children

class TestCase{
    execute(){
        console.log("TestCase : Open browser")
    }
}
class UnitTest extends TestCase{
    execute(){
        console.log("UnitTest : Open browser")
    }
}
class APITest extends TestCase{
    execute(){
        console.log("APITest : Open browser")
    }
}

class E2ETest extends TestCase{
    execute(){
        console.log("TestCase : Open browser")
    }
}
//Multiple functions inherits single parent

let tests = [new UnitTest(), new APITest(), new E2ETest()]
tests.forEach(function(test){
    test.execute();
})

//learn forEach()