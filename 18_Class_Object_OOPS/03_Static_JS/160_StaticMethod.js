//In JavaScript, static members belong to the class itself, not to objects created from that class.

class MathHelper {
  static add(a, b) {        //static function
    return a + b;
  }
}

console.log(MathHelper.add(2, 3)); // 5 //object we have not created as class have the static values

//You cannot call it on an instance:
const helper = new MathHelper();

helper.add(2, 3); // TypeError      

//A static property also belongs to the class:
class User {
  static role = "Admin";    //static instance
}

console.log(User.role); // Admin