//Grandfather -> Father -> Son
//BasePage -> AuthPage -> AdminPage

class BasePage{             //Grandfather
    constructor(name){
        this.name = name
    }
    open(){
        console.log("[Open] " + this.name);
    }
}

class AuthPage extends BasePage{        //father
    login(user){
        console.log("[LOGIN] " + user);
    }
}

class AdminPage extends AuthPage{
        constructor(){
            super("AdminPanel")
        }

        managerUser(){
            console.log("[Admin] managing users");
        }
}

let admin = new AdminPage();
admin.open();
admin.login("Superadmin")
admin.managerUser();

// Supported: single, multilevel, and hierarchical -> extends

// Not supported: multiple inheritance ( class C extends A, B is a syntax error).Workaround is mixins
// Not Supported: Hybrid Inhertance( Class D extends B, c & Class B and C extends A) 
