class car{
    //deafult constructor
    // constructor(){
    //     console.log("I am default constructor.")
    // }
    // there can be only one constructor to a class

    constructor(assigned_name){     //costructor with parameter
        this.name = assigned_name;
        console.log("I am constructor with param as" , this.name);
    }
}

const hyundai = new car("i10");     //Calls the constructor automatically
console.log(hyundai)                //prints object with key and value
console.log(hyundai.name);          //prints value whhich 'name' has
const suzuki = new car("Vitara");   

//The constuctor is a special method that 'new' calls automatically to initialise a new instance.
//its where 'this' gets its properties. 
//Contructor is created only once per class & Runs once per object