//Sorting

let fruits = ["Banana", "Apple", "cherry"];

fruits.sort();
console.log(fruits);

//Sort based on first alphabet in string

let score = [4, 2, 3]

score.sort();
console.log(score);

//sort in ascending order

let nums = [10, 1, 21, 2]
console.log(nums.sort());       //op: [ 1, 10, 2, 21 ]

//the above sorting does not provide an expected sorting because system does NOT sort numbers.
// sort() works for strings
// so, all the numbers are considerd as strings and then sorted
// it considers the first digit as the lowest and sort it accordingly
// this is called - NATRAL SORTING  /   Lexicographic sorting

//for proper sorting
let nums2 = [10, 1, 21, 2]

console.log(nums2.sort((a,b) => a-b));       //Ascending

//it takes first 2 numbers as a & b, we subtract a and b, if the value is negative the index will interchange and vice versa

console.log(nums2);

// console.log(nums2.sort((a,b) => b-a)); // Descending

//Reverse

console.log(nums2.reverse());