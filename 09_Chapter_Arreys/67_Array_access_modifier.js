//Accessing and modification of Array

let statuses = ["pass", "fail", "skip"];    //Array creation

console.log(statuses[1]);
console.log(statuses[2]);

console.log(statuses[4]);

console.log(statuses.at(-2));
console.log(statuses.at(-3));

//Modify Array - As array are mutable
statuses[1] = "blocked";    //new value will get updates at the location
console.log(statuses);      //op: [ 'pass', 'blocked', 'skip' ]

//length
console.log(statuses.length);