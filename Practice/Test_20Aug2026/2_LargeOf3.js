//Q2: Find the Largest of 3 Numbers.

let a= 5;
let b = 6;
let c = 4;

if(a > b && a > c){
    console.log(a+ " is largest of 3");
}
else if(b > a && b > c){
    console.log(b+ " is largest of 3");
}
else{
    console.log(c+ " is largest of 3");
}


console.log("----------------------")




let num = [3 ,5,8];

let large = num[0]

for(test of num){
    if(test > large){
        large = test;
    }
}

console.log("largest of 3 number is " + large)