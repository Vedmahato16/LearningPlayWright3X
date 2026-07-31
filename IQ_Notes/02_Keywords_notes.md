# JavaScript Keywords

## What Are Keywords?
Keywords are **reserved words** in JavaScript that have a special meaning to the language. They cannot be used as variable names, function names, or identifiers.

---

## Comparison Table

| Category | Keywords | Purpose |
|----------|----------|---------|
| **Variable Declaration** | `var`, `let`, `const` | Declare variables with different scoping rules |
| **Control Flow (Conditional)** | `if`, `else`, `switch`, `case`, `break`, `default` | Execute code conditionally |
| **Control Flow (Looping)** | `for`, `while`, `do`, `continue` | Repeat code execution |
| **Function Declaration** | `function`, `return`, `async`, `await`, `yield` | Define and control functions |
| **Object & Class** | `class`, `extends`, `new`, `this`, `super`, `static`, `get`, `set` | OOP and object creation |
| **Error Handling** | `try`, `catch`, `finally`, `throw` | Handle runtime errors |
| **Module System** | `import`, `export`, `from` | Organize code across files |
| **Boolean & Null** | `true`, `false`, `null`, `undefined` | Represent truthy/falsy states and emptiness |
| **Iteration & Collections** | `of`, `in`, `with` | Iterate over values or properties |
| **Other** | `typeof`, `instanceof`, `void`, `delete`, `debugger` | Utility operators and debugging |

---

## Example: `02_Keywords.js`

```javascript
// ===================== 1. VARIABLE DECLARATION =====================
var oldWay = "I'm function-scoped";      // var — avoid in modern JS
let score = 95;                           // let — block-scoped, can reassign
const PI = 3.14159;                       // const — block-scoped, cannot reassign

// PI = 3.14;  // ❌ TypeError: Assignment to constant variable


// ===================== 2. CONTROL FLOW (Conditional) =====================
let age = 20;

if (age >= 18) {
  console.log("Adult");
} else if (age >= 13) {
  console.log("Teen");
} else {
  console.log("Child");
}

// switch-case-break-default
let day = 3;
let dayName;

switch (day) {
  case 1:
    dayName = "Monday";
    break;                // break — exits the switch block
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  default:                // default — runs if no case matches
    dayName = "Unknown";
}
console.log(dayName);     // "Wednesday"


// ===================== 3. CONTROL FLOW (Looping) =====================
// for loop
for (let i = 0; i < 3; i++) {
  console.log("Count:", i);   // 0, 1, 2
}

// while loop
let count = 0;
while (count < 3) {
  console.log("while:", count);
  count++;
}

// do-while loop (runs at least once)
let x = 10;
do {
  console.log("do-while:", x);  // runs once even though condition is false
  x++;
} while (x < 5);

// continue — skip current iteration
for (let i = 0; i < 5; i++) {
  if (i === 2) continue;    // skip i=2
  console.log("continue test:", i);  // 0, 1, 3, 4
}


// ===================== 4. FUNCTION & RETURN =====================
function add(a, b) {
  return a + b;             // return — sends value back and exits function
}
console.log(add(3, 4));     // 7

// async / await
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function greet() {    // async — declares an async function
  await wait(1000);         // await — pauses execution until Promise resolves
  return "Hello after 1s";
}

// greet().then(console.log);


// ===================== 5. OBJECT & CLASS =====================
// class, constructor, new, this
class Animal {
  constructor(name) {
    this.name = name;       // this — refers to the current instance
  }

  speak() {
    console.log(`${this.name} makes a sound.`);
  }
}

// extends, super
class Dog extends Animal {           // extends — inherit from another class
  constructor(name, breed) {
    super(name);                     // super — call parent class constructor
    this.breed = breed;
  }

  speak() {
    super.speak();                   // super — call parent method
    console.log(`${this.name} barks!`);
  }

  static description() {             // static — method on class itself, not instances
    return "Dogs are mammals.";
  }
}

const dog = new Dog("Buddy", "Lab"); // new — creates an instance
dog.speak();
// Buddy makes a sound.
// Buddy barks!

console.log(Dog.description());      // "Dogs are mammals."
// dog.description()  ❌ TypeError (static methods aren't on instances)


// ===================== 6. ERROR HANDLING =====================
try {                                 // try — wrap code that may throw
  throw new Error("Something broke!"); // throw — deliberately raise an error
} catch (err) {                       // catch — handle the error
  console.log("Caught:", err.message);
} finally {                           // finally — always runs (cleanup)
  console.log("Cleanup done.");
}
// Output:
// Caught: Something broke!
// Cleanup done.


// ===================== 7. MODULE SYSTEM =====================
// File: math.js
// export const add = (a, b) => a + b;       // export — expose to other files
// export default class Calculator { ... }    // export default — single default export

// File: app.js
// import { add } from "./math.js";           // import — bring in named exports
// import Calc from "./math.js";              // import — bring in default export


// ===================== 8. ITERATION KEYWORDS =====================
// for...in — iterates over enumerable PROPERTY KEYS (used for objects)
const person = { name: "Alice", age: 30 };
for (let key in person) {
  console.log(key, person[key]);   // "name Alice", "age 30"
}

// for...of — iterates over iterable VALUES (used for arrays, strings, etc.)
const colors = ["red", "green", "blue"];
for (let color of colors) {
  console.log(color);              // "red", "green", "blue"
}


// ===================== 9. typeof & instanceof =====================
console.log(typeof 42);              // "number"
console.log(typeof "hello");         // "string"
console.log(typeof true);            // "boolean"
console.log(typeof undefined);       // "undefined"
console.log(typeof null);            // "object"  (historical JS bug!)
console.log(typeof greet);           // "function"

console.log(dog instanceof Dog);     // true
console.log(dog instanceof Animal);  // true
console.log(dog instanceof Object);  // true (everything is an Object)


// ===================== 10. delete & debugger =====================
const obj = { a: 1, b: 2 };
delete obj.a;                        // delete — removes a property from an object
console.log(obj);                    // { b: 2 }

// debugger — pauses execution if DevTools is open (uncomment to use)
// debugger;


// ===================== 11. CONST BEHAVIOR DEEP DIVE =====================
const ARR = [1, 2, 3];
ARR.push(4);            // ✅ Allowed! const prevents reassignment, not mutation
console.log(ARR);       // [1, 2, 3, 4]

// ARR = [5, 6, 7];     // ❌ TypeError: Assignment to constant variable
```

---

## Flow: How JavaScript Processes a `throw` → `try/catch/finally`

```
┌────────────────────────────────────────────┐
│          NORMAL EXECUTION FLOW              │
│                                            │
│  try {                                     │
│      ┌─ code runs line-by-line ──┐         │
│      │  throw new Error("msg")   │         │
│      └───────────────────────────┘         │
│             │                              │
│             ▼  (exception thrown)          │
│  } catch (err) {                           │
│      ┌─ execution JUMPS here ──┐           │
│      │  console.log(err)       │           │
│      └──────────────────────────┘          │
│  } finally {                               │
│      ┌─ ALWAYS runs ────────────┐          │
│      │  cleanup code            │          │
│      └──────────────────────────┘          │
│  }                                         │
│                                            │
│  → Code after try/catch/finally resumes    │
└────────────────────────────────────────────┘
```

---

## Key Takeaways

| Concept | One-liner |
|---------|-----------|
| **Reserved** | Keywords cannot be used as variable/function names — they belong to the language. |
| **Block-scoped (`let`/`const`)** | `let` and `const` are confined to `{ }` blocks; `var` leaks out of blocks. |
| **`const` ≠ immutable** | `const` means **no reassignment**, but objects/arrays can still be mutated. |
| **`throw` / `try` / `catch` / `finally`** | The standard error-handling quartet — throw to raise, try to guard, catch to handle, finally to cleanup. |
| **`import` / `export`** | The modern module system (ES Modules) replaces script-tag ordering and IIFE patterns. |
| **`for...in` vs `for...of`** | `for...in` iterates **keys** (object properties); `for...of` iterates **values** (array elements, iterables). |
| **`typeof null` is `"object"`** | A well-known JavaScript bug from the first version of JS that can never be fixed. |
| **`debugger`** | A programmatic breakpoint — useful for pausing in DevTools without clicking the Sources panel. |
