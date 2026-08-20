//Q: Find max number in an array

let numbers = [10, 30, 40, 60, 20];
let max;
for (i=1; i<numbers.length; i++){
    if(numbers[i-1]>numbers[i]){
        max = numbers[i-1];
    }
    else if (numbers[i-1]< numbers[i]) {
        max = numbers[i];
    }
} 
console.log(max);

//Alternate
const arr = [12, 45, 7, 89, 23, 54];

let maxi = arr[0];

for(const value of arr){
    if(value > maxi){
        maxi = value;
    }
}

console.log("Maximum in array is:", maxi);

//Q: to find unique values on array
let g = [1,3,4,3,5,2,1]
let unique = [];
for(i=0; i<g.length; i++){
    if(!unique.includes(g[i])){     //!unique - as g[i] is not present in unique[] we apply 'not' to make condition true which later checks for other values
        unique.push(g[i]);
    }
}
console.log(unique);

//Example 2:
const arr1 = [1, 2, 2, 3, 4, 4, 5, 6, 6];

let uniqueArr = [];

for (const value of arr) {
    if (!uniqueArr.includes(value)) {
        uniqueArr.push(value);
    }
}

console.log(uniqueArr); // [1, 2, 3, 4, 5, 6]

//Q: Find Duplicate in an array

const arr2 = [1, 2, 2, 3, 4, 4, 5, 6, 6];

let duplicates = [];

for (const value of arr2) {
    if (arr2.indexOf(value) !== arr2.lastIndexOf(value)) {
        if (!duplicates.includes(value)) {
            duplicates.push(value);
        }
    }
}

console.log(duplicates); // [2, 4, 6]

//Test
let testResults = ["pass", "pass", "fail", "pass", "skip", "pass", "fail", "pass"];

let count = {};

for (const num of testResults) { 
  if (count[num]) {
    count[num]++;
  }
  else { 
    count[num] = 1
  }
}

console.log(count);