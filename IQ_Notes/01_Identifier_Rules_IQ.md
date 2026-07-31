# Identifier Rules in JavaScript

## Allowed Characters

| Rule | Valid Example | Invalid Example |
|---|---|---|
| Can contain letters, digits, `$`, `_` | `var name123 = 10;` | `var name@123 = 10;` |
| Can start with `$` or `_` | `var $ = 20;` `var _a = 30;` | — |
| **Cannot** start with a digit | `var a1 = 50;` | `var 1a = 50;` |
| **Cannot** contain spaces | `var ved_prakash = 80;` | `var ved prakash = 80;` |
| **Cannot** use reserved keywords | `var name = "John";` | `var var = "John";` |

## Case Sensitivity

```
var name = "John";
var Name = "Doe";

console.log(name); // "John"
console.log(Name); // "Doe"
```

`name` and `Name` are **two different variables** — identifiers are case-sensitive.

## Naming Conventions

| Convention | Style | Use For | Example |
|---|---|---|---|
| **camelCase** | `firstName` `totalPrice` | JS variables, functions (standard) | `let userName = "John";` |
| **PascalCase** | `UserProfile` `ShoppingCart` | Classes, constructors | `class UserProfile { }` |
| **snake_case** | `user_name` `total_price` | Python convention (occasional in JS) | `let user_name = "John";` |
| **SCREAMING_SNAKE_CASE** | `MAX_VALUE` `API_KEY` | Constants | `const MAX_VALUE = 1000;` |
| **Hungarian Notation** | `strUserName` `intTotalPrice` | Legacy code (not recommended) | `let strUserName = "John";` |

## Key Takeaways

- Identifiers = names given to variables, functions, classes, etc.
- Allowed characters: **letters** (a–z, A–Z), **digits** (0–9), **`$`** , **`_`**
- **Cannot** start with a digit
- **Cannot** contain spaces or special characters (except `$` and `_`)
- **Case-sensitive** — `myVar` ≠ `myvar`
- Stick to **camelCase** for variables/functions and **PascalCase** for classes in modern JS
