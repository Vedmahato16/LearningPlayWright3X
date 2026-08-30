//Normal form

function greet(name){
    return `Hello ${name}`;
}

//Another form
//Function as Expression
const greet1 = function(name1){         //greet1() is created as variable and its assigned a function with parameter
    return `Hello ${name1}`;            
}

console.log(greet("Mohit"));
console.log(greet1("Guru"));            //Works exactly same



