//Asyncronous callback
//An asynchronous callback is a callback function that runs later, after some task is completed, instead of immediately.
//A callback is asynchronous when it is not executed immediately, but after some delay or external event.
//Basically it includes some time delay, similar for sleep
//Unlike syncronous callback, asyncronous callback does not wait for the process to get completed
//instead while the process is inprogress, it runs other functions/processes

console.log("Test 1: started");     

function apiRecieve(){
    console.log("Test 2: API response recieved")
}
setTimeout(apiRecieve, 5000);       //setTimeout() is an inbuilt function which will keep the process hold for 5 seconds

console.log("Test 3: moving to next test");