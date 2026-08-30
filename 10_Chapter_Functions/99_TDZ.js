//TDZ (Temporal Dead zone)
// TDZ is the time when a variable exists but you are not allowed to use it yet.

/* It is the period between entering a scope and reaching the
 declaration of a let or const variable. 
 During this period, the variable exists but cannot be accessed. */

 //example

 {
    console.log(a);
    let a = 10;
 }

 //Steps involved in TDZ

 //Enter block -> a is created -> (a has NO value yet) 
 // -> console.log(a) (Error) TDZ -> let a = 10;
 // a = 10;


 //IMP: Go through the NOTES for Hoisting and TDZ