//Private Data - use (#) - Hidden data
//Public fields

class Credentials{
     #apikey        //Private
     user;          //'let' keyword is not required inside a class

     constructor(user,key){
        this.user = user;
        this.#apikey = key;
     }

     getAuthHeader(){
        return "Bearer " + this.#apikey;
     }
}

let cred = new Credentials("admin", "Secret_key_1234");

console.log(cred.user);
console.log(cred.apikey);       //underfined as 'apikey' is private to class

console.log(cred.getAuthHeader());

//by using typescript we can assign a private variable with 'private' key & public as 'Public'
