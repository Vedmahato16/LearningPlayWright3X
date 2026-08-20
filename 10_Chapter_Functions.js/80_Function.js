//1st Aug 2026

// without function - repeated logic

let score1 = 85;
let result1 = score1>=70 ? "Pass" : "Fail";
console.log(result1);

let score2 = 45;
let result2 = score2>=70 ? "Pass" : "Fail";
console.log(result2);

//Define a function

function getResult(scores3){   // Scores 3 is called as Parameter
    let result = scores3 >= 70 ? "Pass" : "Fail";
    console.log(`your Score is ${scores3} and result is ` + result);
    return result;
}

//Calling a function

getResult(87);          //87 is an arguement
getResult(56);




