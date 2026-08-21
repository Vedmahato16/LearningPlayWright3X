//find()

let nums = [10, 25, 30, 45];
let result = nums.find(x => x > 20); //find() - Returns the value of the first element in the array where predicate is true, and undefined otherwise.
console.log(result);

//FindIndex()
let index = nums.findIndex(n => n > 20);    //Returns the index of the first element in the array where predicate is true, and -1 otherwise.
console.log(index);

//findLast()
let last = nums.findLast(m => m >20);   //Returns the value of the last element in the array where predicate is true, and undefined otherwise.
console.log(last);

//findLastIndex()
let lindex = nums.findLastIndex(b => b >20);
console.log(lindex);

