//Async/Await
//Async/Await is a syntactic sugar built on top of Promises. It allows us to write asynchronous code in a more synchronous fashion, making it easier to read and understand.
//The async keyword is used to declare an asynchronous function. It automatically returns a Promise, and the await keyword can be used inside an async function to pause execution until a Promise is resolved or rejected.

//What is async/await?
//it is a cleaner way to write Promises. Instead of chaining .then().then().then() you can write code that looks synchronous but works asynchronously
/*
Asynchronous programming
- Async code allows a program to start a long-running task (like fetching data from a file). and
continue with other tasks before the first one finishes.
- Async code prevents the application from freezing, which is critical for user experience.
*/

/*
Why Async Code?

. Some tasks take time to finish (network requests, timers, user input).
. To stay responsive, JavaScript can use async programming.
. Asynchronous flow refers to how JavaScript allows certain operations to run in the
background and let their results be handled when they are ready.
. If JavaScript waited for these tasks, the page would freeze.
. Async code lets the rest of the program continue to run.
. Async code does not run immediately
. everything we do is asynchronous in nature
*/

//Two keywords:

//async - put before a function to make it return a Promise. (a, f, p)
//await - pause here, wait for the Promise to finish, then give me the value. (calling of functions)



