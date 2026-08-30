//8 Aug 2026

//Extract Substring

let str = "Login_Test_Pass_004";

//Slice (start, end) - negative indexes supported (start, end -1)

console.log(str.slice(0, 5));   //prints the string available between the 2 index
console.log(str.slice(11));     //prints the string after the index
console.log(str.slice(-3));     //prints last 3 values

let testNumber = str.slice(-3);

//Substring (start, end) - no negatives (treats as 0);

str.substring(6,10);    //'Test'    //

//at() for single chars

str.at(0);      //"L"
str.at(-1);


