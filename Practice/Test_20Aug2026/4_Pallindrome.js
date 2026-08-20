//Q4: Check whether a string is a Palindrome.

let word = "racecar";

let warr = word.split('');

let rev = warr.reverse();
// console.log(rev)

let revv = rev.join('');

if(word == revv){
    console.log(`${word} is a pallndrome`);
}
else{
        console.log(`${word} is NOT a pallndrome`)
    }

// for (i =0 ; i< warr.length; i++){
//     if(warr[i] === rev[i]){
//         console.log(`${word} is a pallndrome`);
//     }
//     else{
//         console.log(`${word} is NOT a pallndrome`)
//     }
// }