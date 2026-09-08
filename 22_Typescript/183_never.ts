function infiniteLoop():never{
    while(true){}       //this loop will run forever
}

//never - function never returns (throws error or infinite loop)

function throwError(message:string): never{
    throw new Error(message);
    
}

//we use never keyword when we know there is an error