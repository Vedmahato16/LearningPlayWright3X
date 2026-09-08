//CALLBACK FUNCTION
/*
What is a Callback Function?

- A callback is simply a function that you give to another function, saying "Hey, when you're
done, run this."
- Think of it like this -> you go to a restaurant, give your phone number (callback), and say "Call
me when my table is ready." You don't wait at the door. You go shopping. When the table is
ready, they CALL YOU BACK. That's a callback.

a callback is a function passed into another function to be called later.

*/

function placeOrder(item, callback){    //we can use  any callback name as argument which is assigned to a function as parameter 
    console.log(item + " Order Placed..."); //this code will run first
    callback();     //a fucntion is called and this will run after the above code runs completely
}

function orderPending(){
    console.log("Order is pending!");
}
function orderReady(){
        console.log("Order is Ready!");
}
placeOrder("Sandwhich", orderPending)

//another way of writing a callback function
placeOrder("Burger", orderReady)         //Need to check 


//using arrow funnction
placeOrder("Fries", ()=>{       //() NoName/Anonymous fucntion also acts a callback
    console.log("arrow fucntion, i am fucntion without name")
})

//the below code is invalid
// function placeOrder2(item, callback){     //a function parameter mnuist have a name like "callback"
//     console.log(item + " Order Placed..."); 
//     function callback(){       //our fucntion is written inside main fucntion 
//     console.log("arrow fucntion, i am fucntion without name")
// }    
// };

// placeOrder2("Pizza", ());