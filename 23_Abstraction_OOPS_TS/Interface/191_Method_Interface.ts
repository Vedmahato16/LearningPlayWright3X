interface Calculator {
    add (a:number, b:number) :number;       //we can add a method inside an interface, but this method is blank
    subtract(a:number,b:number) : number
}

const calc : Calculator = {             //we can create a method with its activity
    add : (a,b) => a+b,                 //arrow function
    subtract(a,b){                      //Normal function
        return a-b;
    }
}

console.log(calc.add(5,6));
console.log(calc.subtract(7,2));