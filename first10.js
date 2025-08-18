// 1) Print "Hello, World!"
const printHelloWorld = () => console.log("Hello, World!");
printHelloWorld();

// 2) Add Two Numbers
const addTwoNumbers = (firstNumber, secondNumber) => firstNumber + secondNumber;

// 3) Calculate Square Root
const calculateSquareRoot = (value) => Math.sqrt(value);

// 4) Area of a Triangle (base, height)
const triangleArea = (baseLength, heightLength) => 0.5 * baseLength * heightLength;

// 5) Swap Two Variables (without temp)
const swapWithoutTemp = (a, b) => { [a, b] = [b, a]; return { a, b }; };

// 6) Solve Quadratic Equation ax^2 + bx + c = 0
const solveQuadratic = (a, b, c) => {
  const discriminant = b*b - 4*a*c;
  if (discriminant < 0) return [];
  if (discriminant === 0) return [ -b / (2*a) ];
  const sqrtD = Math.sqrt(discriminant);
  return [ (-b + sqrtD) / (2*a), (-b - sqrtD) / (2*a) ];
};

// 7) Convert Kilometers to Miles (1 km ≈ 0.621371 mi)
const kmToMiles = (kilometers) => kilometers * 0.621371;

// 8) Celsius to Fahrenheit
const celsiusToFahrenheit = (celsius) => (celsius * 9/5) + 32;

// 9) Random number between 1 and 100 (inclusive)
const randomOneToHundred = () => Math.floor(Math.random() * 100) + 1;

// 10) Positive / Negative / Zero
const numberSign = (n) => (n > 0 ? "positive" : n < 0 ? "negative" : "zero");
