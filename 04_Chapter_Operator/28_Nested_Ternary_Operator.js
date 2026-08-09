// Multiple conditions using nested ternary operator

let age = 28;
// age > 18 -> he will go to Goa
// Age > 26 -> allowed to Drink

let is_Ved_Enjoy = age > 18 ? (age > 26 ? "Drink" : "Not Allowed") : false;
console.log(`is Ved Allowed to drink? ${is_Ved_Enjoy}`);