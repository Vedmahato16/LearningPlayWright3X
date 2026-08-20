//Q6: Print the Fibonacci Series up to N terms.

let num = 5;
let value = [0 , 1]
for (i=0; i<num-2 ; i++){
    sum = value[i]+ value[i+1]
    value.push(sum)
    
}
console.log(value)
