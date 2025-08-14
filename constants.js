// constants.js
export const PI = 3.141592653589793;
// circumference.js
import { PI } from './constants.js';
export function circumference(r) { return 2 * PI * r; }