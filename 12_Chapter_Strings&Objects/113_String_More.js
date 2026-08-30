//Upper case

let str = " Hello ! World ";
console.log(str.toUpperCase());
console.log(str.toLowerCase());

//Trim white spaces
console.log(str.trim());        //Trim spaces from start and end
console.log(str.trimStart());   //trim spases from start 
console.log(str.trimEnd());     //trim spaces from end

//Replace string
let msg = "Test: Fail. Retry: Fail"
//replace first occurence
console.log(msg.replace("Fail", "Pass"));   //Op: Test: Pass. Retry: Fail
//replace all occurance in a string
console.log(msg.replaceAll("Fail", "PASS"));

console.log(msg.replace(/Fail/g, "Pass"));  //TBD //Regex

//Concatenation
"Hello" + " " + "world";
"Hello".concat(" ", "World");
`${"Hello"} ${"World"}`;