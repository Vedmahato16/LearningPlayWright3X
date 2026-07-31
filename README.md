# Playwright Learning Project

A hands-on JavaScript learning project, structured chapter-by-chapter with runnable code examples and educational IQ notes.

## Project Structure

```
.
├── 01_Chapter_JavaScript/       # Basics: Hello World, let concept
├── 02_Chapter_Identifier/       # Identifier rules, naming conventions, comments
├── 03_Chapter_Literal/          # Literals, null vs undefined, numbers, BigInt
├── 04_Chapter_Operator/         # Operators: assignment, arithmetic, comparison, logical
└── IQ_Notes/                    # Concept notes (comparison tables + diagrams + takeaways)
```

## Chapters

### 01 — JavaScript Basics
| File | Topic |
|------|-------|
| `01_HelloWorld.js` | First program — `console.log("Hello, World!")` |
| `02_LetConcept.js` | The `let` keyword concept |

### 02 — Identifier
| File | Topic |
|------|-------|
| `03_IdentifierRules.js` | Identifier naming rules |
| `04_Indentifier_Rules_Part2.js` | Naming conventions (camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE) |
| `05_Comments.js` | Comment syntax in JavaScript |
| `06_Identifier_IQ.js` | Valid vs invalid identifiers |

### 03 — Literal
| File | Topic |
|------|-------|
| `07_Literals.js` | String, boolean, numeric, null literals |
| `08_Null_Undefined.js` | `null` vs `undefined` |
| `09_Null_IQ.js` | Numbers: decimal, hex, octal, exponent |
| `11_Number_Literal.js` | Numeric literal formats |
| `12_Literal_Number_Part2.js` | Numeric separators, BigInt, Infinity, NaN |

### 04 — Operator
| File | Topic |
|------|-------|
| `13_Datatypes.js` | JavaScript data types |
| `14_Assignment_Operator.js` | Assignment operators (`=`, `+=`, `-=`, ...) |
| `15_Arithematic_Operator.js` | Arithmetic operators (`+`, `-`, `*`, `/`, `%`) |
| `16_Comparision_Operator.js` | Comparison operators (`==`, `===`, `!=`, `>`, `<`) |
| `17_Logical_Operator.js` | Logical operators (`&&`, `\|\|`, `!`) |
| `18_Confusing_comparision.js` | Tricky comparison cases |
| `19_Confusing_comparision_Part2.js` | More tricky comparison cases |

### IQ Notes
Concept notes in `IQ_Notes/` — each follows a comparison-table + code example + diagram + key takeaways format.

| File | Topic |
|------|-------|
| `01_Identifier_Rules_IQ.md` | Identifier rules recap |
| `02_Keywords_notes.md` | JavaScript keywords |
| `03_VS_Code_Commands_Mac_IQ.md` | VS Code shortcuts (Mac) |
| `04_VS_Code_Commands_Windows_IQ.md` | VS Code shortcuts (Windows) |
| `05_Let_Var_Const_Diff.md` | `let` vs `var` vs `const` |
| `SourceCode_ByteCode_BinaryCode_IQ.md` | Source vs Byte vs Binary code |

## How to Run

Run any example file with Node.js:

```bash
node 01_Chapter_JavaScript/01_HelloWorld.js
```

## How to Create a New IQ Note

Follow the prompt template in [`IQ_Notes/__PROMPT_TEMPLATE__.md`](IQ_Notes/__PROMPT_TEMPLATE__.md).
