//General form
function doubleMe(a){
    return a*2;
}
console.log(doubleMe(6));


//Arrow function
const doubleA = (a1) => a1*2;       //return keyword is not requried  
console.log(doubleA(3));

//Arrow function withour argument
const tripleA = () => "Staging";
console.log(tripleA());

//Multiline expression
const getResult = (score) => {   //by using the curly braces{} we need to use return keyword
    if(score > 70) return "Pass";
    return "Fail";              // We can remove the else statement. else is not mandatory here
}

const getResult2 = (score2) => {
    if(score2 >60) return "pass";
    else return "fail";         //added else statement
}

console.log(getResult(67));
console.log(getResult2(98));