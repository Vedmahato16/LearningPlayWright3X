class TestCase{
    #status
    static #count = 0;

    constructor(name){
        this.name = name;
        TestCase.#count++;
    }

    run(pass){
        this.#status = pass ? "Passed" : "Failed"
    }

    getStatus(){
        return this.#status
    }

    //get the counter 
    static getCount(){
        return TestCase.#count;
    }

    //setter is not required as run() is doing it
}

const tc = new TestCase("Login")
tc.run(true)
console.log(tc.getStatus());
new TestCase("Login")
new TestCase("Login")
new TestCase("Login")

console.log(TestCase.getCount());

