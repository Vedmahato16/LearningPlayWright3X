
let url = "https://staging.com/login?retry=true"

//includes
url.includes("staging")     //true
url.includes("prod")        //false

// startswith()  / endswith()
url.startsWith("https")     //true
url.startsWith("http://")   //false
url.endsWith("true")        //true

//indexOf() / lastIndexOf()

console.log(url.indexOf("a"));
console.log(url.lastIndexOf("t"));
console.log(url.indexOf("mahi"));   //if JS could not able to search any string it retuens -1 as output

