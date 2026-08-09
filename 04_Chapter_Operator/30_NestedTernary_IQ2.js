let temp = 5;
let feel = (temp >= 40) ? "Very Hot" :
    (temp >= 30) ? "Hot" : 
        (temp >= 20) ? "Warm" : 
            (temp >= 10) ? "cool" : "freezing";

console.log("Temperature:", temp, "| Feel :", feel);