# JavaScript Functions — IQ Notes

## What are Functions?

Functions are reusable blocks of code that perform a specific task. They help organize code, avoid repetition, and make programs easier to maintain.

---

## Function Types Comparison

| Aspect | Function Declaration | Function Expression | Arrow Function |
|--------|----------------------|-------------------|-----------------|
| **Syntax** | `function name() {}` | `const name = function() {}` | `const name = () => {}` |
| **Hoisting** | Hoisted (can call before declaration) | Not hoisted | Not hoisted |
| **this Binding** | Own `this` context | Own `this` context | Inherits `this` from parent scope |
| **When to Use** | General purpose, regular functions | Callbacks, flexibility | Modern code, concise syntax |
| **Arguments Object** | Yes | Yes | No (use rest parameters) |

---

## Function Declaration Syntax

```javascript
// Basic Function
function greet(name) {
  return `Hello, ${name}`;
}

// Function with Multiple Parameters
function add(a, b) {
  return a + b;
}

// Function with Default Parameters
function multiply(a, b = 1) {
  return a * b;
}

// Function with Rest Parameters
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
```

---

## Function Execution Flow

```
┌─────────────────────────────────────┐
│ 1. Function Call                    │
│    greet("Ali")                     │
└────────────────┬────────────────────┘
                 │
        ┌────────▼────────┐
        │ 2. Parameters   │
        │    name = "Ali" │
        └────────┬────────┘
                 │
        ┌────────▼────────────────────┐
        │ 3. Execute Function Body    │
        │    return `Hello, ${name}`  │
        └────────┬────────────────────┘
                 │
        ┌────────▼──────────────────┐
        │ 4. Return Result          │
        │    "Hello, Ali"           │
        └───────────────────────────┘
```

---

## Real-World Examples

### Example 1: Array Transformation (from 73_Array_transform.js)
```javascript
const numbers = [1, 2, 3, 4, 5];

// Map: Transform each element
const doubled = numbers.map(num => num * 2);
// Result: [2, 4, 6, 8, 10]

// Filter: Keep elements matching condition
const evens = numbers.filter(num => num % 2 === 0);
// Result: [2, 4]
```

### Example 2: Switch with Functions
```javascript
function checkDay(day) {
  switch(day) {
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    default:
      return "Unknown";
  }
}

console.log(checkDay(1)); // "Monday"
```

### Example 3: User Input Function
```javascript
function processUserInput(userInput) {
  if (userInput === "") {
    return "Input cannot be empty";
  }
  return `You entered: ${userInput}`;
}
```

---

## Key Function Concepts

### 1. **Parameters vs Arguments**
- **Parameters**: Variables in function definition
- **Arguments**: Actual values passed when calling

```javascript
function add(a, b) {  // 'a' and 'b' are parameters
  return a + b;
}
add(5, 3);  // 5 and 3 are arguments
```

### 2. **Return Statements**
- A function ends when it hits `return`
- Code after `return` is not executed
- Functions without explicit `return` return `undefined`

```javascript
function demo() {
  console.log("First");
  return "Value";
  console.log("Never prints"); // Unreachable
}
```

### 3. **Scope**
- Functions create their own scope
- Variables declared inside are local
- Functions can access outer scope variables

```javascript
const global = "I'm global";

function myFunc() {
  const local = "I'm local";
  console.log(global);  // ✓ Can access
  console.log(local);   // ✓ Can access
}

console.log(local);  // ✗ Error - local is not defined
```

### 4. **Callback Functions**
- Functions passed as arguments to other functions
- Used in array methods: `.map()`, `.filter()`, `.forEach()`

```javascript
const numbers = [1, 2, 3];
const squared = numbers.map(function(num) {
  return num * num;
});
// Result: [1, 4, 9]
```

---

## Common Function Patterns

| Pattern | Use Case | Example |
|---------|----------|---------|
| **Pure Function** | No side effects, same input = same output | `const add = (a, b) => a + b;` |
| **Callback** | Async operations, event handlers | `.then(callback)`, `.addEventListener()` |
| **Recursive** | Problem breaks into smaller versions | Factorial, tree traversal |
| **Immediately Invoked** | Run once immediately | `(function() { code })();` |

---

## ✅ Key Takeaways

1. **Functions are reusable code blocks** — Write once, use many times
2. **Three main types** — Declarations, expressions, and arrow functions
3. **Parameters and return values** — Pass data in, get results out
4. **Scope matters** — Variables inside are local, not global
5. **Callbacks everywhere** — Modern JS uses callbacks heavily in array methods
6. **Arrow functions are modern** — Shorter syntax, inherited `this` context
7. **Always return explicitly** — Don't rely on undefined returns
8. **Use descriptive names** — `calculateTotal()` not `calc()` or `process()`

---

## Quick Practice

```javascript
// Write a function that:
// 1. Takes an array of numbers
// 2. Returns only numbers greater than 10
// 3. Doubles each number

function processNumbers(arr) {
  return arr
    .filter(num => num > 10)
    .map(num => num * 2);
}

console.log(processNumbers([5, 15, 8, 20])); 
// Expected: [30, 40]
```
