# Array Functions in JavaScript

JavaScript provides a variety of built-in array functions that allow developers to manipulate and interact with arrays efficiently. Below are some of the most commonly used array functions, along with explanations and examples.

## 1. `push()`
The `push()` method adds one or more elements to the end of an array and returns the new length of the array.

### Example:
```javascript
let fruits = ['apple', 'banana'];
fruits.push('orange');
console.log(fruits); // Output: ['apple', 'banana', 'orange']
```

## 2. `pop()`
The `pop()` method removes the last element from an array and returns that element. This method changes the length of the array.

### Example:
```javascript
let fruits = ['apple', 'banana', 'orange'];
let lastFruit = fruits.pop();
console.log(lastFruit); // Output: 'orange'
console.log(fruits); // Output: ['apple', 'banana']
```

## 3. `shift()`
The `shift()` method removes the first element from an array and returns that element. This method also changes the length of the array.

### Example:
```javascript
let fruits = ['apple', 'banana', 'orange'];
let firstFruit = fruits.shift();
console.log(firstFruit); // Output: 'apple'
console.log(fruits); // Output: ['banana', 'orange']
```

## 4. `unshift()`
The `unshift()` method adds one or more elements to the beginning of an array and returns the new length of the array.

### Example:
```javascript
let fruits = ['banana', 'orange'];
fruits.unshift('apple');
console.log(fruits); // Output: ['apple', 'banana', 'orange']
```

## 5. `map()`
The `map()` method creates a new array populated with the results of calling a provided function on every element in the calling array.

### Example:
```javascript
let numbers = [1, 2, 3];
let doubled = numbers.map(num => num * 2);
console.log(doubled); // Output: [2, 4, 6]
```

## 6. `filter()`
The `filter()` method creates a new array with all elements that pass the test implemented by the provided function.

### Example:
```javascript
let numbers = [1, 2, 3, 4, 5];
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // Output: [2, 4]
```

## 7. `reduce()`
The `reduce()` method executes a reducer function (that you provide) on each element of the array, resulting in a single output value.

### Example:
```javascript
let numbers = [1, 2, 3, 4];
let sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum); // Output: 10
```

## 8. `forEach()`
The `forEach()` method executes a provided function once for each array element.

### Example:
```javascript
let fruits = ['apple', 'banana', 'orange'];
fruits.forEach(fruit => {
    console.log(fruit);
});
// Output:
// apple
// banana
// orange
```

## 9. `find()`
The `find()` method returns the value of the first element in the provided array that satisfies the provided testing function. Otherwise, it returns `undefined`.

### Example:
```javascript
let numbers = [1, 2, 3, 4, 5];
let found = numbers.find(num => num > 3);
console.log(found); // Output: 4
```

## 10. `slice()`
The `slice()` method returns a shallow copy of a portion of an array into a new array object selected from `start` to `end` (end not included).

### Example:
```javascript
let fruits = ['apple', 'banana', 'orange', 'mango'];
let citrus = fruits.slice(2);
console.log(citrus); // Output: ['orange', 'mango']
```

These array functions are essential for effective array manipulation in JavaScript, allowing for cleaner and more efficient code.