// mathModule.js
export function add(a, b) {
    return (a + b);

}
export function subtract(a, b) {
    return (a - b);

}

// Update mathModule.js step 1
export default function multiply(a, b) {
    return (a * b);

}

// Combine Functions Across Modules
import { toUpperCase } from './stringModule.js';
 
export function addAndLogUpper(a, b) {
    const result = (a + b);
    console.log(toUpperCase(result.toString()));
}

// Task: Combine the array and math modules to create a scenario in which you find the maximum number in an array, multiply it by a value, and then convert the result to uppercase using the string module.
import { findMax } from './arrayModule.js';

export function maxMultiplyUpper(...arr) {
    return toUpperCase(multiply(findMax(arr), 8).toString());

}
