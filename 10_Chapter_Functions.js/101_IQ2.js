let a = 10;
console.log(a);

if(true){
    console.log(a);     // Error : a is block scoped
    let a = 20;
}