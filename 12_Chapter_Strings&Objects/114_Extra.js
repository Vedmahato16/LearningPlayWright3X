let url = "https://app.vwo.com?app=pramod";
console.log(url.replace(/app/g , "qa"));    //regex pattern


//split a string
let sep = "pass,fail,skip"
console.log(sep.split(","))     //creats an array and stores the values into it
console.log("Hello".split("")); //Op: [ 'H', 'e', 'l', 'l', 'o' ]

//Join strings in array
let part = ["2024", "03", "07"];
console.log(part.join("-"));    //OP: 2024-03-07


