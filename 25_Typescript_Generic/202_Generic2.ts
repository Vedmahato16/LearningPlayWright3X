//Normal Function
function getString(name:string) : string {
    return "Amit";
}

getString("Pramod");
//getString(123);  //function will not accept string datatype

//Above function can be written in generic form which can acccpt assigned datatype

function getFirstResult<T>(result : T[]){       //'T' is a placeholder which accept only assigned datatype // here, which acts as return type
    return result[0]!;      // ! = non null assertion operator
}

let firstCode = getFirstResult<number>([23,45,67]);
console.log("First Number: ", firstCode);

let firstChar = getFirstResult<string>(["Manu","CHiku", "Roshan"]);
console.log("First string: ", firstChar);

let firstBool = getFirstResult<boolean>([true, false, true])
console.log("First Boolean: ", firstBool)

//Placeholder 'T' can be replaces with any value
function getFirstResult2<Ved>(result : Ved[]) : Ved{          //we can add a return type to the function and works the same
    return result[0]!;      // ! = non null assertion operator
}

let getFirst = getFirstResult2<number>([22,44,77])
console.log(getFirst)   //22