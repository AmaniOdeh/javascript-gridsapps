// utils.js
export function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }
export function multiply(a, b) { return a * b; }
export function divide(a, b) { if (b === 0) throw new Error('Division by zero'); return a / b; }
// main.js
import { sum, multiply, divide } from './utils.js';
console.log(sum(1,2,3));