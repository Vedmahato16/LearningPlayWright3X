//String conversion

//To string
console.log((200).toString());   //convert a number to string
console.log(true.toString());    //convert a boolean to string

//This conversion is used when we get a API response

//we can also convert a string to number
console.log(Number("43"));

console.log(parseInt("345pf"));   //fetch integers in a string
console.log(parseFloat("3.145tf"))//fatch float value on string

let str = "hello"
str[0] = "H";   //stirngs are immutable in nature
console.log(str)    //no change in the value

let upper = str.toUpperCase();
console.log(upper)
