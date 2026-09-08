let a = "Professional"
class Student{
    static collageName = "PW AT BATCH"

    constructor(name){
        this.name = name;
    }
    static display(){
        console.log(this.name + " are part of the "+ Student.collageName);   //Here this.name will take the name of the class
        console.log(a);         //professional
    }
    nsf(){
        console.log(this.name)
    }
}

let amit = new Student("Amit");
let miti_jha = new Student("Miti_jha");
let suma = new Student("Suma")
let Padma = new Student("Padma");

console.log(Student.collageName);   //PW AT BATCH
console.log(amit.name);             //Amit
console.log(miti_jha.name);         //Miti_jha

Student.display();