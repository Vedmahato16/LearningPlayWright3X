//concatinate

let a = [1,3]
let b = [2,4]

let c = a.concat(b);

console.log(c);


//Spread (modern way) - concat
// ... all the element

let d = [...a,...b];

console.log(d);

//Join  : Turns an array into a big string

let s = ["Pass", "Fail", "Skip"]
console.log(s.join(" | "));     // Joins all the elements in an array with a pipe ('|') character




