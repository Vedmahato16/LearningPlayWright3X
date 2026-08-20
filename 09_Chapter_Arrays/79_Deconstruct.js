//Deconstruct

let [first, second, third ] = [10, 20, 30]

console.log(first); // 1o will be assigned to 'first' variable
console.log(second);
console.log(third);

console.log("----------------")

let a = [22, 33, 44, 55, 66];
[pratham, dwitiya, ...baki] = a;       // ...baki will store the remaining values as an array

console.log(pratham);
console.log(dwitiya);
console.log(baki);