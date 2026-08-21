// Arrey literal
let browser = ["Chrome", "Firefox", "Edge"];    //we mostly use this way of array  


//Array constructor
let scores = new Array(3);  //creates an empty array of size 3
scores[0] = 3;
scores[1] = 4;
scores[2] = 6;

console.log(scores);

let scores2 = new Array(1,2,3,4);   //creates an array having values [1,2,3,4]
console.log(scores2);

let number = new Array(100, 200, 300, 400);

let test = Array.of(11, 22, 33, 44);    // we can also create an array using of function
console.log(test.length)
console.log(test)

//Array.from()
let chars = Array.from("hello");    //from() function is only introduced to break a string and store the characters seperately
console.log(chars);     //op: [ 'h', 'e', 'l', 'l', 'o' ]