import { callB } from './a.js';
import { callA } from './b.js';
console.log(callB()); // A->B
console.log(callA()); // B->A