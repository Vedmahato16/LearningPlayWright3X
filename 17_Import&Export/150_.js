import {BASE_URL, formatUpperCaseString} from './TestUtil.js';
import {BaseURL as Link, formatTestName} from './Util.js'
console.log(BASE_URL);      

let result = formatUpperCaseString("vedic");
console.log(result);

// console.log(fname);      //this cant get imported as its its exported

console.log(Link);

let upper = formatTestName("playwright");
console.log(upper);