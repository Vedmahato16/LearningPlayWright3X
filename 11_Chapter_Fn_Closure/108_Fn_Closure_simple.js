function makeRateLimiter(limit){
    let call = 0;
    function check(){
        call++
        return call <= limit;       //Returns boolean for condition
    }
    return check;
}

let limiter = makeRateLimiter(3)
console.log(limiter());
console.log(limiter());
console.log(limiter());
console.log(limiter());