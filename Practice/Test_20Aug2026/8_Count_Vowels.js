//Count the Vowels in a given string.

let str = "Ved Prakash"

let brok = str.split('')

let vowels = ['a','e','i','o','u']
let vow = 0
for(value of brok){
    if(vowels.includes(value)){
    vow=vow+1;
    }
}

//let norm = brok.length - vow;

console.log(`Vowels: ${vow}`)
