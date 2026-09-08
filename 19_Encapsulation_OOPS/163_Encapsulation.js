//29th Aug 2026

//Encapsulation
//Encapsulation means wrapping data and the methods that operate on that data inside a single unit, so the internal details are hidden from outside code.
//Idea: Instead of letting other code directly change an object’s internal state, you control how that state is accessed and modified.

class Person{

    #child1;
    #child2;

    constructor(name, ch1, ch2){
        this.name = name;
        this.#child1 = ch1;
        this.#child2 = ch2;
    }

    getChild1(){        //Getter //this fucntion is used to fetch the same of #child1
        return this.#child1;
    }

    setChild1(changed_name){        //Setter //this fucntion is used to set the change the name of #child1
        this.#child1 = changed_name;
    }
}

let p = new Person("Vedic", "Lexie", "Alex")
console.log(p.getChild1());
p.setChild1("Lexus")
console.log(p.getChild1());

//Rules: 
//1. Keep your variables private
//2. private vaiables are accessible throgh Getters and setters
//3. encapsulation works within the class
//