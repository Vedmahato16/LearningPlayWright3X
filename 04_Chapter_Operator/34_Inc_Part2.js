let a = 10; 
console.log(++a + a + a++); // Output: 11 + 11 + 11 = 33
console.log(a); // Output: 12

let i =1;
let result = i++ + ++i; // Output: 1 + 3 = 4
console.log(result , i);  // Output: 4 3

let b = 10;
console.log(++b + ++b); // Output: 11 + 12 = 23
console.log(b); // Output: 12

let c = 34;
let result2 = c++;
console.log(result2); // Output: 34
console.log(c); // Output: 35

let d = 100;
console.log(d++ + ++d +d++ + ++d); //408
console.log(d); //104

let e = 37;
console.log(--e + e--); //72
console.log(e); // 35

let f = 5; 
let g = f-- - --f; 
console.log(g, f); // 2,3

let j = 1; 
    
let r = j++ > 1 ? j++ : ++j; // 3
console.log(r, j);//3 3