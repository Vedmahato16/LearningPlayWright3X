let tests = ["login", "checkout", "search"];

for(i=0; i<tests.length; i++){
    console.log(tests[i])
}

//for....of (Cleanest for values)
for(let test of tests){
    console.log(test);
}

//forEach 
tests.forEach((test, index)=> {
    console.log(`${index}: ${test}`)
}
)