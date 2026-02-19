import multiply, { add, subtract } from './mathModule.js';
import { toUpperCase, toLowerCase } from './stringModule.js';
 
// Call the functions and log results (your choice of arguments)
console.log('Add: ', add(5, 3));  // Test your add function
console.log('Uppercase: ', toUpperCase('hello'));  // Test string manipulation
console.log('Subtract: ', subtract(5, 3));  // Test your add function
console.log('Lowercase: ', toLowerCase('HELLO'));  // Test string manipulation

// Update math module step 2 ; See line 1
console.log('Multiply: ', multiply(4, 5));

import { findMax, reverseArray } from './arrayModule.js';

console.log('Max: ', findMax([1, 2, 3, 4, 5]));  // Test findMax
console.log('Reversed: ', reverseArray([1, 2, 3]));  // Test reverseArray

// Combine Functions Across Modules task 2

import { addAndLogUpper } from './mathModule.js';
 
addAndLogUpper(10, 20);  // Test the new function

import { maxMultiplyUpper } from './mathModule.js';

console.log('Multiplied Max Number: ', maxMultiplyUpper(28, 40, 5, 39, 2));
 