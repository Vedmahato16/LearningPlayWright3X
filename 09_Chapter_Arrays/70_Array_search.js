//Searching

let result = ["pass", "fail", "pass", "error", "fail"];

//indexof() search from start and returns index number of value from an array, if element is not present it return -1

console.log(result.indexOf("error"));     //3 //as element is present at 3rd index
console.log(result.indexOf("skip"));     //-1 // as the value is not present in array it returns -1 as output

//lastindexof() search from the end of an array and returns element's index number or -1 based on the availability

console.log(result.lastIndexOf("fail"));     //4 //searches from the end and tells the index of it
console.log(result.lastIndexOf("jump"));

//Includes - it will check if value is available. Returns boolean

console.log(result.includes("error"));      //true as value is present in array