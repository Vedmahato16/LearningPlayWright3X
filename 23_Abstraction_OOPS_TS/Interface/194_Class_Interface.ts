interface Executable{
    name: string;
    run() : void;
    getStatus() : string;
}

//A class always implements an interface
//An interface always extends another interface
class TestCase implements Executable {
    name: string;
    constructor(name : string) {
        this.name = name;
    }
    run(): void {
        console.log("[Run] " + this.name);
    }
    getStatus(): string {
        return "Pass";
    }
}

let exec = new TestCase("Suraj");
console.log(exec.name);
exec.run()
console.log(exec.getStatus())

