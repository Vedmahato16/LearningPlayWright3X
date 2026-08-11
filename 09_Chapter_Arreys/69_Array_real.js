let browser = ['Chrome', 'Firefox', 'Opera', 'Edge', 'Safari'];
console.log(browser.length);

browser.pop();
console.log(browser);

let remove = browser.shift();
console.log(browser);
console.log(remove);

for(i=0; i< browser.length; i++){
    console.log(browser[i]);
    if(browser[i]==="Opera"){
        console.log("Opera is not supported");
    }
}