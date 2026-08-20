//Arrey checking
//check if something is an arrey

let a = [1,2,3];
console.log(Array.isArray(a));      //isArray() - returns a boolean value wether value stored in a variable is an Array or not

let result = Array.isArray([3,5,6]);
console.log(result);                //we can directly check is something is a string 

let b = "nothing";
console.log(Array.isArray(b));


//every() - check if all the elements in an array falls under the given condition

let c = [78, 88, 99];
console.log(c.every(s => s > 70));  //checks if all the elements in an array is more than 70

let d = [34, 65, 78].every(s => s>60);
console.log(d)


//some()  -  checks if atleast one value in an array matches the condition

let e = [45, 56, 67];
console.log(e.some(s => s >60));    //checks if atleat 1 value matched the condition

//incude() - check if the element is element is present in array

let f = [45, 66, 89];
console.log(f.includes(66));

//to find unique values on array
let g = [1,3,4,3,5,2,1]
let unique = [];
for(i=0; i<g.length; i++){
    if(!unique.includes(g[i])){
        unique.push(g[i]);
    }
}

console.log(unique);