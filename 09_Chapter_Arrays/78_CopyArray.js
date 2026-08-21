//Different ways to copy an array

//Shallow copy - Original will not be affected when a copy is modified

let original = [1,2,3];

let copy1 = [...original];      //spread
console.log("spread",  copy1);

let copy2 = original.slice();
console.log(copy2);

let copy3 = Array.from(original);
console.log(copy3);

let copy4 = original.concat();
console.log(copy4);

let copy5 = original;
console.log(copy5);

copy1.push(99);
console.log(original);
console.log(copy1);

console.log("---------------")
//Deep Copy
let deep = original;
original.push(44);

console.log(original);
console.log(deep);