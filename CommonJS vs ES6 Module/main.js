import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const cjs = require('./math.cjs');
import { add as esmAdd } from './math.mjs';
console.log(cjs.add(1,2), esmAdd(3,4));