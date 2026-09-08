class Bug{
    constructor(title, severity){
        this.title = title;         //variables can be assigned and declared directly inside constructor
        this.severity = severity;
    }

    display(){
        console.log(`[${this.severity}] ${this.title}`);
    }
}

let b1 = new Bug("Login Crash", "Criteria")
let b2 = new Bug("Typo in footer", "Low");

b1.display();
b2.display();