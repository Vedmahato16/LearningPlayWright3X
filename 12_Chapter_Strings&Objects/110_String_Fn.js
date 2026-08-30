// Stirng properties and basic access

let a = "dsadeafef'f'efewafaf"      //we can add a single quote inside double quote
let b = 'thdhhd"F"rdrhdrthrth'      //we can also add a double quote inside a single quote

let str = "Hello, world!"
console.log(str.length);            //prints length of string
console.log(str[0]);                //print value stored at 0th index of str
console.log(str[6]);
console.log(str.at(-1));            //print value stored at last of str

//charAt

str.charAt(3);                      //fetch value stored at 3rd index
str.charCodeAt(0);                  //fetched the ascii value of the value present 0th index