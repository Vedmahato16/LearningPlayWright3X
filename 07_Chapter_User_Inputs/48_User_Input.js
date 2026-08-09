//take input from user
// this code will not run on VS as this a browser specific code

let num = prompt("Enter a number:");

num = Number(num);

if (num % 2 === 0) {
    console.log(num +" is even");
}
else {
    console.log(num + " is odd");
}
