import { captureInput } from './input.js';
const nameField = captureInput('#name');
nameField.onChange(v => console.log('Name ->', v));