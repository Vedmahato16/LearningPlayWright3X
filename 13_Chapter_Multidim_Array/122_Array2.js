let grid = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

//print the output
console.log(grid[0][1]);    //20
console.log(grid[2][2]);    //90

//update an array
grid[1][1] = 100;
console.log(grid)

//length of 2D array is only counted as rows
console.log(grid.length);       //3
console.log(grid[1].length);    //3
//print last element in the matrix/ grid
console.log(grid[grid.length - 1][grid[0].length - 1])  //grid[2][2]

//2D array with different type of data

let testMatrix = [

    ["login", "pass", 200],
    ["Checkout", "Fail", 300],
    ["Search", "Pass", 180]
]

for(let i=0; i<testMatrix.length; i++){
    for(let j=0; j<testMatrix[i].length; j++){
        process.stdout.write(testMatrix[i][j] + " ");
    }
    console.log("");
}

console.log("---------------------")

//using for..of loop

for(let row of testMatrix){
    for(let el of row){
        process.stdout.write(el + " ")
    }
    console.log("")
}
