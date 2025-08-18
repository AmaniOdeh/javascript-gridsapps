import { fromB } from './b.js';
export function fromA() { return 'A'; }
export function callB() { return 'A->' + fromB(); }