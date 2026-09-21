//Abstraction 
/*Abstraction vs Encapsulation > They Are NOT the Same.

Encapsulation is about DATA HIDING - making fields private so nobody can access them directly. It's
about protection. You use #private fields and public getters/setters.

Abstraction is about COMPLEXITY HIDING - showing a simple interface while hiding the
complicated implementation. It's about simplification. You use abstract classes, interfaces, and
well-designed methods.
*/

/*
Feature   |  Encapsulation                       Abstraction
----------|-------------------------------------------------------------------------------------
Focus     |  Hide DATA                           Hide COMPLEXITY
          |                                     
Tool      |  Private fields, getters/setters     Abstract classes, interfaces, simple methods
          |  
Question  |  Who can access?                     What should be visible?
          |  
Analogy   |  Lock on engine hood                 Steering wheel hides steering mechanism
*/

//ABSTRACTION IN JS
/*
1. Definition: Hiding internal implementation details and showing only necessary functionality.
2. How it’s done: Functions, classes, and modules.
3. Real-life Example: A coffee machine. You press a button to make coffee, but you don’t see how water boils or coffee brews.
*/

//Example
class CoffeeMachine {
  makeCoffee() {
    this.#boilWater();
    this.#brewCoffee();
    console.log("Coffee is ready!");
  }
  #boilWater() { console.log("Boiling water..."); }
  #brewCoffee() { console.log("Brewing coffee..."); }
}

const coffee = new CoffeeMachine();
coffee.makeCoffee(); // User only sees "Coffee is ready!"


//ENCAPSULATION
/*
1. Definition: Bundling data and methods together, restricting direct access to internal state.
2. How it’s done: Private fields (#), getters, setters, closures.
3. Real-life Example: A bank account. You can deposit or withdraw money, but you cannot directly change the balance.
*/

//Example
class BankAccount {
  #balance;
  constructor(initialBalance) {
    this.#balance = initialBalance;
  }
  deposit(amount) { this.#balance += amount; }
  withdraw(amount) {
    if (amount <= this.#balance) this.#balance -= amount;
    else console.log("Insufficient balance");
  }
  getBalance() { return this.#balance; }
}

const account = new BankAccount(1000);
account.deposit(500);
console.log(account.getBalance()); // 1500
//account.#balance; // ❌ Error: private field
