//Generic in Typescript
//Generics let you write code that works with many different types without losing type safety.
//Instead of fixing a type in advance, you use a placeholder like 'T' and then replace it with the actual type when the function, class, or interface is used.

function identity<T>(value: T): T {
  return value;
}

const num = identity(10);        // number
const text = identity("hello");  // string
const flag = identity(true);     // boolean

console.log(num);

/*Here:
- T is a generic type parameter
- 'identity' can accept any type
- the return type is the same as the input type.
*/

/* Why use generics?
They help when you want:
- reusable functions
- type-safe containers
- flexible classes and interfaces
- code that works for multiple data types 
*/

//Generic Array 

function printArray<T>(items: T[]): void {
  items.forEach(item => console.log(item));
}

printArray<number>([1, 2, 3]);
printArray<string>(["a", "b", "c"]);

/* This means:
- the function works with arrays of any type
- the compiler still knows the type inside the array  */

//Generic interface example
interface Box<T> {
  value: T;
}

const box1: Box<number> = { value: 123 };       //object created 
const box2: Box<string> = { value: "hello" };

console.log(box1.value);    //123

//Generic class example
class DataStore<T> {
  private data: T;

  constructor(value: T) {
    this.data = value;
  }

  getData(): T {
    return this.data;
  }
}

const store1 = new DataStore<number>(100);
const store2 = new DataStore<string>("JavaScript");

console.log(store1.getData());
console.log(store2.getData());

//multiple generic example
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const result = pair("A", 1);    // ["A", 1]
console.log(result[0]);

