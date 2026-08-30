//Closure - A closure in JavaScript happens when an inner function remembers and can access variables from its outer function, even after the outer function has finished running.
//A closure is when an inner function remembers and can access variables from outer function, even after the outer function has finished executing

function startBrowser(){        //we can hide the code inside a function for data privacy 
    let name = "Edge";

    function installBrowser(){
        console.log(name);
    }

    return installBrowser;
}

const runTc = startBrowser();   //startBrowser() has a function as return
runTc();

//Closures are commonly used for data privacy, counters, callbacks, and maintaining state.