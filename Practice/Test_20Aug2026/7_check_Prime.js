//Q7: Check whether a number is Prime or Not.

let num = 67;

// if(num % 2 == 0 || num % 3 ==0 || num % 5 ==0 || num % 7==0){
//     console.log(`${num} is not prime`)
// }
// else{
//     console.log(`${num} is prime`)
// }

let count = 0;
for(let i = 2; i<num; i++){
    if(num% i == 0){
        count = count+1
    }
}

if(count > 0){
    console.log(`${num} is not prime`)
}
else{
    console.log(`${num} is prime`)
}