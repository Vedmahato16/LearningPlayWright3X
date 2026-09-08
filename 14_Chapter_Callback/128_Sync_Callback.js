//Syncronous callback
//foreach() function is the best example for syncronous callback
//as foreach function runs through each element in an array one by one and run the process
//forEach() automatically calls your callback function once for each array element.
//Foreach() function passess argument is order: function(currentValue, index, array)
//Current value stores each value in array. index stores the location of the value in array. Array contains the entire array

let testResult = ["PASS", "FAIL", "SKIP", "PASS"]

testResult.forEach(function(result, index){     //are are only using the currentvalue and index of the each value
    console.log("test " + index + "-> " + result)
});

