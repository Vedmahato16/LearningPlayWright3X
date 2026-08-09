// 21 July 2026
// Switch statement in JavaScript
// The switch statement is used to perform different actions based on different conditions. 
// It evaluates an expression and matches the expression's value to a case clause, 
// executing the associated block of code.

// Syntax of switch statement
// switch (expression) {
//   case value1:
//     // Code to be executed if expression === value1
//     break;   //Imp: The break statement is used to exit the switch statement. If break is omitted, the next case will be executed even if it doesn't match the expression.
//   case value2:
//     // Code to be executed if expression === value2
//     break;   // Fall-through
//   ...
//   default:
//     // Code to be executed if expression doesn't match any case
// }

// What happens if we don't use break statement in switch case?
// If we don't use the break statement, the switch statement will continue to execute the next case even if it doesn't match the expression. 
// This is called "fall-through" behavior. It can be useful in some cases, but it can also lead to unexpected results if not used carefully.
// Always add //Fall-through comment to indicate that the fall-through behavior is intentional.

let day = 9;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break; // Fall-through
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("I don't know that day!");
}