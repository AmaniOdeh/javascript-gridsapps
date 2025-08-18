// shapes.js
export class Circle {
  constructor(r) { this.r = r; }
  area() { return Math.PI * this.r * this.r; }
}
export class Square {
  constructor(s) { this.s = s; }
  area() { return this.s * this.s; }
}
// main.js
import { Circle, Square } from './shapes.js';
console.log(new Circle(2).area(), new Square(3).area());
