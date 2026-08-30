
//Reverse of string
let str = "Hello"

let rev = "";

for(i=str.length-1; i>=0; i--){
    rev = rev+ str[i];
}

console.log(rev);


//Pallindrome

let str2 = "racecar"

let rev2 = ""
for(i=str2.length-1; i>=0; i--){
    rev2 = rev2 + str2[i];
}

if(str2 == rev2){
    console.log("Yes");
}
else{
    console.log("No")
}