//We can add a function inside an object

const user = {
    name: "Vedic",
    printName(){
        return this.name;   //this keyword will take the key available inside object
    }
}

console.log(user.printName());