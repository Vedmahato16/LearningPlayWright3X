let tests = ["login", "checkout", "search"];

for(i=0; i<tests.length; i++){
    console.log(tests[i])
}

console.log("----------------")
//for....of (Cleanest for values)
for(let test of tests){
    console.log(test);
}
console.log("----------------")
//forEach 
tests.forEach((test, index)=> {
    console.log(`${index}: ${test}`)
}
)