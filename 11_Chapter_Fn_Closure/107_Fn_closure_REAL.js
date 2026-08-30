function maxRetryTracker(max){
    let attempt = 0
    function tryAgain(name){
        attempt++
        if(attempt > max){
            return `${name} exceeded max retry of ${max}`
        }
        return `Attempt ${attempt}/${max} for ${name}`
    }
    return tryAgain;

}

const runTCRetry = maxRetryTracker(3)
console.log(runTCRetry("Login"))
console.log(runTCRetry("Login"))
console.log(runTCRetry("Login"))
console.log(runTCRetry("Login"))

