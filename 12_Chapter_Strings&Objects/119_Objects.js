const user = {
    name : "Vedic",
    age  : "22",
    email: "vedic@test.com"
};

console.log(user)
                         
//Accessing properties

console.log(user.name);

//modify or add properties
user.city = "Banglore";     //Add
user.age = 31;              //Modify
console.log(user);
delete user.email;          //Delete
console.log(user)           