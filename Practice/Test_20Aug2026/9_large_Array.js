//Q9: Find the Largest Number in an Array.

let arr = [45,67,23,85,47]

let large = arr[0]

for(test of arr){
    if(test > large){
        large = test;
    }
}

console.log(`largest number is ${large}`);