# Array Iteration in JavaScript

Arrays are often iterated to read, update, filter, or transform values. JavaScript provides several ways to do this.

## 1) for loop

The traditional `for` loop is the most basic and gives full control over index.

```javascript
const fruits = ["apple", "banana", "mango"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
```

Output:
```javascript
apple
banana
mango
```

Use when:
- You need index access
- You want maximum control
- You are working with performance-sensitive loops

---

## 2) for...of loop

`for...of` is the cleanest way to iterate through array values.

```javascript
const fruits = ["apple", "banana", "mango"];

for (const fruit of fruits) {
  console.log(fruit);
}
```

Output:
```javascript
apple
banana
mango
```

Use when:
- You want values only
- You do not need the index

---

## 3) forEach()

`forEach()` executes a callback for each item in the array.

```javascript
const fruits = ["apple", "banana", "mango"];

fruits.forEach((fruit, index) => {
  console.log(index + ": " + fruit);
});
```

Output:
```javascript
0: apple
1: banana
2: mango
```

Use when:
- You want to loop over values
- You do not need to return a new array

---

## 4) map()

`map()` creates a new array by transforming each element.

```javascript
const numbers = [1, 2, 3, 4];

const doubled = numbers.map(num => num * 2);

console.log(doubled);
```

Output:
```javascript
[2, 4, 6, 8]
```

Use when:
- You want to transform array values
- You need a new array

---

## 5) filter()

`filter()` returns a new array containing only elements that pass a condition.

```javascript
const numbers = [10, 20, 30, 40, 50];

const evenNumbers = numbers.filter(num => num % 2 === 0);

console.log(evenNumbers);
```

Output:
```javascript
[10, 20, 30, 40, 50]
```

Use when:
- You want to keep only matching values

---

## 6) reduce()

`reduce()` reduces an array to one value by combining elements.

```javascript
const numbers = [10, 20, 30];

const total = numbers.reduce((sum, num) => sum + num, 0);

console.log(total);
```

Output:
```javascript
60
```

Use when:
- You want to sum or combine values
- You want one final result

---

## 7) some()

`some()` checks whether at least one element matches a condition.

```javascript
const numbers = [1, 3, 5, 7];

const hasEven = numbers.some(num => num % 2 === 0);

console.log(hasEven);
```

Output:
```javascript
false
```

Use when:
- You need to check if any item matches

---

## 8) every()

`every()` checks whether all elements satisfy a condition.

```javascript
const numbers = [2, 4, 6, 8];

const allEven = numbers.every(num => num % 2 === 0);

console.log(allEven);
```

Output:
```javascript
true
```

Use when:
- You need to validate all items

---

## 9) for...in loop

`for...in` iterates over array indexes (keys). It is mostly used for objects, not recommended for arrays.

```javascript
const fruits = ["apple", "banana", "mango"];

for (const index in fruits) {
  console.log(index + ": " + fruits[index]);
}
```

Output:
```javascript
0: apple
1: banana
2: mango
```

Use with caution:
- Better for objects
- Not preferred for arrays

---

## 10) entries(), keys(), values()

These methods provide iterator objects.

### entries()
```javascript
const fruits = ["apple", "banana", "mango"];

for (const [index, value] of fruits.entries()) {
  console.log(index, value);
}
```

Output:
```javascript
0 "apple"
1 "banana"
2 "mango"
```

### keys()
```javascript
const fruits = ["apple", "banana", "mango"];

for (const index of fruits.keys()) {
  console.log(index);
}
```

Output:
```javascript
0
1
2
```

### values()
```javascript
const fruits = ["apple", "banana", "mango"];

for (const value of fruits.values()) {
  console.log(value);
}
```

Output:
```javascript
apple
banana
mango
```

---

## Summary

- `for` loop: best for full control
- `for...of`: best for values
- `forEach()`: best for simple iteration
- `map()`: transforms values and returns a new array
- `filter()`: keeps only matching values
- `reduce()`: combines values into one result
- `some()`: checks if any value matches
- `every()`: checks if all values match

Example with all together:

```javascript
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 18 },
  { name: "Charlie", age: 30 }
];

const adults = users.filter(user => user.age >= 18);

const names = adults.map(user => user.name);

console.log(adults);
console.log(names);
```

Output:
```javascript
[
  { name: "Alice", age: 25 },
  { name: "Bob", age: 18 },
  { name: "Charlie", age: 30 }
]

["Alice", "Bob", "Charlie"]
```

This is the most common way to iterate and manipulate arrays in JavaScript.