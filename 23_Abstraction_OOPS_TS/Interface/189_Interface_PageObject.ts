interface BasePage{
    url: string;
    title: string;
}

interface LoginPage extends BasePage {
    usernameSelector:string;
    passwordSelector:string;
    loginButtonSelector: string;

}

interface FreePageTrial extends BasePage {
    usernameSelector: string;
    submitButtonSelector:string;
}

let loginPage: LoginPage = {        //as we use LoginPage interface here, and this interface extends to the BasePage, as the BasePage is completely hidden - Abstraction is achieved
    url:"/login",
    title:"Login Page",
    usernameSelector: "#username",
    passwordSelector: "#password",
    loginButtonSelector: "login-btn"
}

let freeTrialPage : FreePageTrial = {
    url: "/freetrial" ,
    title: "Free Page",
    usernameSelector : "#username",
    submitButtonSelector : "#submit"
}

console.log("url: ", loginPage.url)     //url:  /login
console.log("Title: ", loginPage.title);        //Title:  Login Page
console.log("submitButton: ", freeTrialPage.submitButtonSelector);      //submitButton:  #submit