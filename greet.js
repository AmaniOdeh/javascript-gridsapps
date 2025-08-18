// greet.js
export default function greet(name) { return `Hello, ${name}!`; }
// main.js
import greet from './greet.js';
console.log(greet('Amani'));