//scope of function

let env = "Staging"     //Global variable

function setupConfig(){
    let timeout = 3000;     //local variable
    console.log(env);
    console.log(timeout);   //both local and global variables are allowed inside a function
}

setupConfig()
console.log(env)
// console.log(timeout)        //error : local variables cannot be used out side function
    
//----------------------------------------------

let g_x = 10;

function outer(){
    let x = 30

    function inner(){
        let y = 50;
        console.log(g_x , x, y);    //innser function can access all the variables created outside it
        g_x = 20;                   //We can reassign a global variable
    }
    inner();
    // console.log(y)
}

outer();

// console.log(y)
// console.log(x)
console.log(g_x)