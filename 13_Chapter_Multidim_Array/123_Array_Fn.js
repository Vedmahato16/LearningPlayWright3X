let score = [
    [85, 90, 78],
    [60, 45, 70],
    [95, 88, 92]
]

let sum = score.map(row => row.reduce((a,b) => a+b));   //this will add all the values in each row

console.log(sum)

//Print all the elements in 2D array which contains "fail"

let suiteResults = [
    ["login-pass", "register-pass", "logout-pass"],
    ["search-pass", "filter-fail", "sort-pass"], 
    ["checkout-fail", "payment-fail", "confirm-pass"]
];

for(let i = 0; i<suiteResults.length; i++){
    for(let j=0; j<suiteResults[i].length; j++){
        if(suiteResults[i][j].includes("fail")){
            console.log(suiteResults[i][j]);
        }
    }
}

