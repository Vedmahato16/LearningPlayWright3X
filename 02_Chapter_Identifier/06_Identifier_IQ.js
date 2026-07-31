// =================================
// JavaScript Identifier Rules - IQ
// =================================

let validName = "starts with letter";
let _private = "starts with underscore";
let $jquery = "starts with dollar sign";

let item1 = "letter then digit";
let _temp2 = "underscore then digit";
let $var123 = "dollar then digits";
let a1_b2 = "mixed letters digits underscore";

//let 1stPlace ="invalid";
//let 2ndItem = "invalid"; // SyntaxError: Invalid or unexpected

// Keyword
// let class = "invalid";
// let const = "invalid";
//let function = "invalid";
let Function = "invalid"; // valid because it is case sensitive

let MyVar = "uppercase M";
let myvar = "lowercase v";|

// Unicode letters and Unicode escape sequences are allowed

let café = "Unicode letter é";
let 你好 = "Chinese characters";
let \u0041 = "Unicode escape for A";
let \u005f = "Unicode escape for _";

// let my-name = "invalid"; 
// let my name = "invalid"; //SyntaxError: Unexpected identifier
// let my@name = "invalid"; // SyntaxError: Unexpected token
// let my#name = "invalid"; // SyntaxError: Unexpected token
// let my!name = "invalid"; // SyntaxError: Unexpected token