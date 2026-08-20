// Q10: Remove Duplicate Values from an Array.

let arr = [34,56,76,34,56,77,11]

let newArr = []

for(value of arr){
    if(!newArr.includes(value)){
        newArr.push(value)
    }
}

console.log(newArr);

