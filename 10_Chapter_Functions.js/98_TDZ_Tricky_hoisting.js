// let a = "Pramod"

// if(true){
//     console.log(a);     
//     let a = "Dutta"
// }

// TDZ - Temporal Dead Zone

//As let is block scoped, so let wont use the global variable, rather it checks inside the block
// In above code, as a is not initialized while called, so JS thinks a is not defined yet but will be initialized later
// So, JS will consider a as TDZ(exists but not initialized)
//TDZ only happens for let and const

//let and const are hoisted too, but they remain in the temporal dead zone until their declaration is reached

var b = "Sunita"

if(true){
    console.log(b);     
    var b = "kumari"
}

/*as var is not block scope, console.log(b) will take the value of b
avaialble in the code and use it */

