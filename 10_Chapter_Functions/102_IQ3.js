console.log(MAX_VALUE);     //TDZ : const values are moved to TDZ
const MAX_VALUE = 100;
MAX_VLAUE = 400;            //const values are not muteable

const score = 200
score = score+1;            //const values are not mutable

const pi = 3.14;

let abc = "Anil"
console.log(abc);           //op: Anil
