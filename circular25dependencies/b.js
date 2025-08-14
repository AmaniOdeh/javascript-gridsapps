import { fromA } from './a.js';
export function fromB() { return 'B'; }
export function callA() { return 'B->' + fromA(); }