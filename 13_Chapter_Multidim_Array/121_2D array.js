// 1D Array
let single = [1,2,3,4];

//2D Array
//A 2D array is an array of arrays.
let mad = [
    [1, 2, 3, 4]    // 1X4 
]
let grid = [
    [1, 2, 3],      //Matrix
    [4, 5, 6],
    [7, 8, 9]
];

//iterate / create loop through 2D array

for(i=0; i<3; i++){
    for(j=0; j<3; j++){
        //console.log(grid[i][j]);    //it will print all the values in array in seperate lines
        process.stdout.write(grid[i][j] + "");      //it will print all the values in array in a single line,
        //process.stdout.write() only accepts strings so we concat "" to make it act as a string
    }
    console.log("");        // to print in new line after every row
}