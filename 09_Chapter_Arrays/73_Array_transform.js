// 28 july 2026
// Map
let scores = [45, 61, 88, 75, 90, 33];

let grades = scores.map(s => s > 70 ? "Pass" : "Fail");

console.log(grades)

//map is used when we want to transform the arrey into a new arrey of the same size.

//Filter

let pass = scores.filter(s => s >=70);
console.log(pass);


//reduce  //not used oftenly

let Add = scores.reduce(Sum,s)=>(Sum+s, 0);      //Lazy version for for loop
console.log(Add);       //check this code   //check exercise 123


