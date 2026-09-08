class Animal{
    constructor(name){
        this.name = name;
    }
    
    eat(){
        console.log(this.name + " is eating")
    }

    sleep(){
        console.log(this.name + " is sleeping.")
    }

    foo(){
        console.log("Foo Called!")
    }
}

class Dog extends Animal{       //Inherits Animal class
    constructor(name, breed){
        super(name);            //calls the parent constructor and assign the value  
        this.breed = breed
    }

    bark(){
        super.foo()             //super is mainly used to call parent constructors or methods, such as super(name) and super.foo().
        console.log(super.name) //undefined as name is stored in dog instance. Hence we cannot call a variable from paraent constructor
        super(name)
        console.log(this.name + " is barking.")
    }
}

let dog = new Dog("Rex", "DobberMan");      //object of Dog class is created
dog.eat();          
dog.sleep();
dog.bark();
console.log(dog.breed);