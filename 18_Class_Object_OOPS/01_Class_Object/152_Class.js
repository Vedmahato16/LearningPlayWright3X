//A class in JavaScript is a blueprint for creating objects. It defines properties and methods that the objects created from it can use.

class Person {                  //defines blueprint
  constructor(name, age) {      //initializes object data
    this.name = name;           //object properties
    this.age = age;
  }

   greet() {                    //is a method
    return `Hello, my name is ${this.name}.`;
   }
}

const person1 = new Person("Ved", 25);  //creates object from the class

console.log(person1.name);      // Ved
console.log(person1.age);       // 25
console.log(person1.greet());   // Hello, my name is Ved