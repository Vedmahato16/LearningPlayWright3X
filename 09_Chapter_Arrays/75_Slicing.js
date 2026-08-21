//Slicing and combining

let arr = [1, 2, 3, 4, 5];

//slice(start , end)
//Returns a new array
// Does not modify the array, not mutable.
// start index is included
// End is excluded
// array index start from 0
// if end is omitted, it returns element from start

console.log(arr.slice(1,3));

console.log(arr.slice(2));

console.log(arr.slice(-2));

console.log(arr.slice(-5));

console.log(arr.slice(0));

console.log(arr.slice(-3, -5));  //slice travel from left to right

