let arr = [1, 2, 3];

//Add an element at the END
arr.push(4);        //push fn will add an element at the end of the arrray
console.log(arr);

//Remove an element from END
arr.pop();          //pop() fn will remove an element from the end of an arrray
console.log(arr);

arr.push(6,7);
console.log(arr);

// Add to Beginning
arr.unshift(0);
console.log(arr);

//Remove from beginning
arr.shift();
console.log(arr);

//remove from middle
arr.splice(2, 1);       //it removes 1 element from 2nd index
console.log(arr);       //op: [ 1, 2, 6, 7 ]

arr.splice(2, 0, 99);       //2 - control moves to 2nd index; 0 - does not remove the value on 2nd index; 99 - includes 99 at 2nd index, slides other elements
console.log(arr);

//Splice rule : splice(where, howManyToRemove, whatToAddMaybe)

arr.splice(1, 2, 10, 20);
console.log(arr);

arr.splice(-1, 1, 1);   //negative indexing also works for splice asit will remove from end of an array
console.log(arr);
