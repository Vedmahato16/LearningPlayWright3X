# let vs var vs const — The Difference

## Comparison Table

| Aspect | `var` | `let` | `const` |
|--------|-------|-------|---------|
| **Introduced in** | ES5 (2009) | ES6 (2015) | ES6 (2015) |
| **Scope** | Function-scoped | Block-scoped `{}` | Block-scoped `{}` |
| **Hoisting** | Hoisted + initialized as `undefined` | Hoisted but NOT initialized (TDZ) | Hoisted but NOT initialized (TDZ) |
| **Reassignment** | ✅ Allowed | ✅ Allowed | ❌ NOT allowed (`TypeError`) |
| **Redeclaration** | ✅ Allowed (same scope) | ❌ SyntaxError | ❌ SyntaxError |
| **Initialization** | Optional (defaults to `undefined`) | Optional (defaults to `undefined`) | **Required** at declaration |
| **Use case** | Legacy / avoid | Mutable variables | Immutable bindings / constants |

> **TDZ = Temporal Dead Zone**: the variable exists but is unreachable until the `let`/`const` line executes. Accessing it earlier throws `ReferenceError`.

## Real Code Example — from `02_Chapter_Identifier/04_Indentifier_Rules_Part2.js`

```js
var firstName = "Johnny";
var lastName = "Doe"; // camel case

let userName = "John Doe";
let totalPrice = 100;
let isAvailableIn = true;

const MAX_VALUE = 1000;
const API_KEY = "abc1234";
const DATABASE_URL = "localhost";
```

### What happens when you try to change them?

```js
totalPrice = 200;        // ✅ let: reassignment allowed
MAX_VALUE = 2000;        // ❌ const: TypeError: Assignment to constant variable
var firstName = "Jane";  // ✅ var: redeclaration allowed (same scope)
let userName = "Jane";   // ❌ let: SyntaxError: Identifier 'userName' has already been declared
```

## Visual Flow — Scope & Hoisting

```
            var                let / const
─────────────────────────────────────────────────────
Function scope ──┐     Block scope ──┐
                 │                   │
{                │                   │
  var a = 1;   ──┘  {                │
}                  let b = 2;      ──┘
                   const c = 3;
                 }
─────────────────────────────────────────────────────
a: accessible anywhere in the function (even outside { })
b, c: accessible only inside the { } block

             Hoisting behavior
─────────────────────────────────────────────────────
console.log(x);   // undefined   (var: hoisted as undefined)
var x = 5;

console.log(y);   // ReferenceError: Cannot access 'y'
                  // before initialization  (TDZ!)
let y = 5;
```

## Key Takeaways

- **`var`**: function-scoped, hoisted to `undefined`, can be redeclared — the old, error-prone way; avoid in modern code.
- **`let`**: block-scoped, mutable, protected by TDZ — use it for values that change.
- **`const`**: block-scoped, must be initialized, cannot be reassigned — use it by default; prefer it over `let` unless you need reassignment.
- **Rule of thumb**: default to `const`, switch to `let` only when reassignment is needed, and never reach for `var` in new code.
