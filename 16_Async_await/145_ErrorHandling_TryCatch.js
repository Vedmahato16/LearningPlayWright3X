//Error Handling - Error handling is the process of detecting, managing, and responding to errors in a program so it does not crash unexpectedly.
/*Exapmple:
try {
  console.log("Opening file");
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Cleanup completed");
}

//try: contains code that might fail.
catch: runs when an error occurs.
error: contains information about the problem.
finally: runs whether an error occurs or not.
//
*/


async function testAPI() {
    try{
        let result = await Promise.reject("502 service unavailable");
        console.log('Result', result);  //this will not be executed as promise is rejected, hence move to catch()
    } catch(error){                 //error will fetch the error message as the promise is rejected
        console.log("Error:" + error);
    } finally {
        console.log("Clean Up!")
    }
}

testAPI()