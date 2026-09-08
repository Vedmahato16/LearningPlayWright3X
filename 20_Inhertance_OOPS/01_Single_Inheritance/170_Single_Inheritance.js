//Inheritance : Inheritance in JavaScript is a feature that allows one object or class to acquire properties and methods from another object or class.
//Single inheritance
class Animal {
  eat() {
    console.log("Animal eats");
  }
}

class Dog extends Animal {      
  bark() {
    console.log("Dog barks");
  }
}

const dog = new Dog();

dog.eat();  // Inherited method //Dog inherits the eat() method from Animal using extends.
dog.bark(); // Dog's own method

//------------------------------------------------

class BasePage{
    constructor(pageName){
        this.pageName = pageName
    }

    open(){
        console.log("Opening the page")
    }
    close(){
        console.log("Closing the page")
    }
}

class loginPage extends BasePage{

}

let page = new loginPage()
page.open()
page.close()