import log from './logger/logger.js'        //for any default export code we need not to add {} which importing as this used for normal export codes
// import {logBetter} from '../17_Import&Export/logger/logger.js'      //we can traverse from parent folder to our required folder using '../'
import * as logger from './logger/logger.js'      //by using * we can import all the exported functions from reqired file. Not advised to use * as importing everything and use only few.

log("Starting");

// logBetter("Ending");

//refer linux masterclass to understand ./, ../, .cd, dir, etc

logger.default("Lets Go!!");
logger.logBetter("Thats It");       //use alias name to refer to the exported function


//we should not use import * as it imports all the functions from a file. it will cause lint error fail. as it consumes more memory in runtime.
//Lint/eslint - it is a library which make sure you follow proper JS or TS rules