//An enum is a way to give a set of named values a friendly name. It lets you define a collection of related constants in a readable way.
//Enum is a set of named constraints

enum Direction {
  Up,
  Down,
  Left,
  Right
}

console.log(Direction.Up);    // 0
console.log(Direction.Left);   // 2

/*  Why use enums?
Makes code more readable
Replaces magic numbers/strings with meaningful names
Groups related constants together
*/

//Types of enums in TypeScript
//1. Numeric enum
//Numeric Enum auto-assigns numbers starting from 0. 
enum Status {
  Pending,   // 0
  Active,    // 1
  Inactive   // 2
}
//OR
// enum Status {
//   Pending = 1,
//   Active = 2,
//   Inactive = 3
// }


//2. String enum
//String enums have explicit values
enum Theme {
  Light = "LIGHT",
  Dark = "DARK"
}

//3. Heterogeneous enum - possible, but not recommended usually

enum Mixed {
  Yes = "YES",
  No = 0
}

//Example
enum TestStatus{
    Pass = "PASS",
    Fail = "FAIL",
    Skip = "SKIP",
    Pending = "PENDING",
    Blocked = "BLOCKED"
}

console.log(TestStatus.Pass);
console.log(TestStatus.Pending);

