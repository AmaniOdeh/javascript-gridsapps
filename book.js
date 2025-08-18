// book.js
export const book = { title: 'Eloquent JS', author: 'Marijn Haverbeke', price: 25 };
// main.js
import { book } from './book.js';
console.log(book.title, book.author, book.price);