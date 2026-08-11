// Find max number in an array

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