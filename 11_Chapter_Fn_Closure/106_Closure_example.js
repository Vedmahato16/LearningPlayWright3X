function makeCounter(start =0){     //default parameter. If no value is provided start becomes 0
    let count = start;
    return{
        increment(){count++},
        decrement(){count++},
        get(){return count}

    }
}

let counter = makeCounter(10);      //as makeCounter() returns function, we create function as expression and use it for calling the return functions
counter.increment();                //even if above line executes the parent function the inner function can be executed later
counter.increment();
counter.increment();
console.log(counter.get())
