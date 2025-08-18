

// 11) Check If a Number is Odd or Even
const isOddOrEven = (n) => (n % 2 === 0 ? "even" : "odd");

// 12) Find the Largest Among Three Numbers
const largestOfThree = (a, b, c) => Math.max(a, b, c);

// 13) Check If a Number is Prime
const isPrime = (n) => {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
};

// 14) Print All Prime Numbers in an Interval
const primesInRange = (start, end) => {
  const out = [];
  for (let i = Math.max(2, start); i <= end; i++) if (isPrime(i)) out.push(i);
  return out;
};

// 15) Find the Factorial of a Number (iterative)
const factorialIter = (n) => {
  if (n < 0) throw new Error("Negative not allowed");
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
};

// 16) Display the Multiplication Table
const multiplicationTable = (n, upTo = 10) =>
  Array.from({ length: upTo }, (_, i) => `${n} x ${i + 1} = ${n * (i + 1)}`);

// 17) Print Fibonacci Sequence (first n numbers, iterative)
const fibonacciN = (n) => {
  if (n <= 0) return [];
  const seq = [0];
  if (n === 1) return seq;
  seq.push(1);
  for (let i = 2; i < n; i++) seq.push(seq[i - 1] + seq[i - 2]);
  return seq;
};

// 18) Check Armstrong Number (narcissistic for base-10)
const isArmstrong = (n) => {
  const s = String(Math.abs(n));
  const p = s.length;
  let sum = 0;
  for (const ch of s) sum += Math.pow(+ch, p);
  return sum === Math.abs(n);
};

// 19) Find Armstrong Numbers in an Interval
const armstrongInRange = (start, end) => {
  const out = [];
  for (let i = Math.min(start, end); i <= Math.max(start, end); i++) {
    if (isArmstrong(i)) out.push(i);
  }
  return out;
};

// 20) Simple Calculator
const simpleCalculator = (a, b, op) => {
  const ops = {
    "+": (x, y) => x + y,
    "-": (x, y) => x - y,
    "*": (x, y) => x * y,
    "/": (x, y) => (y === 0 ? NaN : x / y),
  };
  return ops[op] ? ops[op](a, b) : NaN;
};

// 21) Sum of First n Natural Numbers
const sumNaturalNumbers = (n) => (n < 1 ? 0 : (n * (n + 1)) / 2);

// 22) Check If Two Numbers Have Same Last Digit
const sameLastDigit = (a, b) => Math.abs(a) % 10 === Math.abs(b) % 10;

// 23) HCF / GCD
const gcd = (a, b) => {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};

// 24) LCM
const lcm = (a, b) => (a === 0 || b === 0 ? 0 : Math.abs(a * b) / gcd(a, b));

// 25) Factors of a Number
const factorsOf = (n) => {
  n = Math.abs(n);
  const out = [];
  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
      out.push(i);
      if (i * i !== n) out.push(n / i);
    }
  }
  return out.sort((x, y) => x - y);
};

// 26) Sum of Natural Numbers Using Recursion
const recursiveSumNatural = (n) => (n <= 0 ? 0 : n + recursiveSumNatural(n - 1));

// 27) Guess a Random Number (utility factory)
const makeNumberGuesser = (min = 1, max = 100) => {
  const target = Math.floor(Math.random() * (max - min + 1)) + min;
  return (guess) => (guess === target ? "Correct!" : guess < target ? "Too low" : "Too high");
};

// 28) Shuffle Deck (Fisher–Yates); general array shuffle
const shuffleArray = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// 29) Fibonacci Using Recursion (return first n numbers)
const fibonacciRecursive = (n) => (n <= 0 ? [] : n === 1 ? [0] : n === 2 ? [0,1] : (() => {
  const prev = fibonacciRecursive(n - 1);
  return [...prev, prev[prev.length - 1] + prev[prev.length - 2]];
})());

// 30) Factorial Using Recursion
const factorialRec = (n) => (n <= 1 ? 1 : n * factorialRec(n - 1));

// 31) Decimal to Binary
const decimalToBinary = (n) => (n >>> 0).toString(2);

// 32) ASCII Value of Character
const asciiValue = (ch) => ch.charCodeAt(0);

// 33) Check Palindrome String
const isPalindrome = (str) => {
  const s = String(str).toLowerCase().replace(/[^a-z0-9]/g, "");
  return s === s.split("").reverse().join("");
};

// 34) Sort Words Alphabetically
const sortWords = (sentence) =>
  sentence.split(/\s+/).filter(Boolean).sort((a, b) => a.localeCompare(b)).join(" ");

// 35) Replace Characters in a String (all occurrences)
const replaceCharacters = (str, findCh, replaceCh) => str.split(findCh).join(replaceCh);

// 36) Reverse a String
const reverseString = (str) => [...String(str)].reverse().join("");

// 37) Create Objects in Different Ways
const createObjects = () => {
  const objLiteral = { a: 1 };
  function Ctor(x) { this.x = x; }
  const objCtor = new Ctor(5);
  const objCreate = Object.create(null); objCreate.nullProto = true;
  return { objLiteral, objCtor, objCreate };
};

// 38) Count Occurrences of a Character
const countCharOccurrences = (str, ch) => [...String(str)].filter(c => c === ch).length;

// 39) Count Vowels & Consonants
const countVowelsConsonants = (str) => {
  const s = String(str).toLowerCase().replace(/[^a-z]/g, "");
  const vowels = s.match(/[aeiou]/g)?.length || 0;
  const consonants = s.length - vowels;
  return { vowels, consonants };
};

// 40) Remove Whitespace
const removeWhitespace = (str) => String(str).replace(/\s+/g, "");

// 41) Capitalize First Letter
const capitalizeFirst = (str) => String(str).charAt(0).toUpperCase() + String(str).slice(1);

// 42) Count Words
const countWords = (str) => (str.trim() ? str.trim().split(/\s+/).length : 0);

// 43) Toggle Case
const toggleCase = (str) =>
  [...String(str)].map(ch => (/[a-z]/.test(ch) ? ch.toUpperCase() : /[A-Z]/.test(ch) ? ch.toLowerCase() : ch)).join("");

// 44) Title Case
const titleCase = (str) => str.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());

// 45) Reverse Words in a Sentence
const reverseSentenceWords = (str) => str.trim().split(/\s+/).reverse().join(" ");

// 46) Sort Numbers Asc & Desc
const sortNumbersAsc = (arr) => arr.slice().sort((a, b) => a - b);
const sortNumbersDesc = (arr) => arr.slice().sort((a, b) => b - a);

// 47) Merge & Sort Arrays
const mergeAndSortArrays = (a, b) => [...a, ...b].sort((x, y) => (x > y) - (x < y));

// 48) Remove Falsy Values
const removeFalsyValues = (arr) => arr.filter(Boolean);

// 49) Find Max & Min in Array
const arrayMax = (arr) => Math.max(...arr);
const arrayMin = (arr) => Math.min(...arr);

// 50) Sum of Array Elements
const sumArray = (arr) => arr.reduce((sum, x) => sum + x, 0);

// 51) Product of Array Elements
const productArray = (arr) => arr.reduce((prod, x) => prod * x, 1);

// 52) Random Alphanumeric String
const randomAlphanumeric = (length = 8) => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let s = "";
  for (let i = 0; i < length; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
};

// 53) Starts With
const startsWithSubstr = (str, substr) => String(str).startsWith(substr);

// 54) Trim String
const trimString = (str) => String(str).trim();

// 55) Object to JSON String
const objectToJSONString = (obj) => JSON.stringify(obj);

// 56) Contains Substring
const containsSubstring = (str, sub) => String(str).includes(sub);

// 57) Compare Two Strings
const areStringsEqual = (a, b) => String(a) === String(b);

// 58) Encode String to Base64 (browser)
const encodeBase64 = (str) => (typeof btoa === "function" ? btoa(str) : Buffer.from(str, "utf8").toString("base64"));

// 59) Replace All Instances of a Character
const replaceAllInstances = (str, find, replaceWith) => String(str).split(find).join(replaceWith);

// 60) Replace Line Breaks with <br>
const lineBreaksToBr = (str) => String(str).replace(/\r?\n/g, "<br>");

// 61) Display Date & Time
const getCurrentDateTime = () => new Date().toString();

// 62) Check Leap Year
const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

// 63) Format Date as MM/DD/YYYY
const formatDateMMDDYYYY = (date = new Date()) => {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
};

// 64) Display Current Date
const getCurrentDate = () => new Date().toDateString();

// 65) Compare Two Dates
const compareDates = (d1, d2) => {
  const t1 = new Date(d1).getTime();
  const t2 = new Date(d2).getTime();
  if (t1 === t2) return "equal";
  return t1 < t2 ? "before" : "after";
};

// 66) Countdown Timer (returns controller)
const createCountdownTimer = (seconds, onTick, onDone) => {
  let remaining = seconds;
  onTick?.(remaining);
  const id = setInterval(() => {
    remaining -= 1;
    onTick?.(remaining);
    if (remaining <= 0) {
      clearInterval(id);
      onDone?.();
    }
  }, 1000);
  return { stop: () => clearInterval(id) };
};

// 67) Remove Specific Item from Array
const removeItem = (arr, value) => arr.filter((x) => x !== value);

// 68) Check if Array Contains Value
const arrayContains = (arr, value) => arr.includes(value);

// 69) Insert Item at Specific Position
const insertAtPosition = (arr, index, value) => {
  const a = arr.slice();
  a.splice(index, 0, value);
  return a;
};

// 70) Append Object to End of Array
const appendObject = (arr, obj) => [...arr, obj];

// 71) Check If Object is an Array
const isArray = (value) => Array.isArray(value);

// 72) Empty an Array
const emptyArray = (arr) => { arr.length = 0; return arr; };

// 73) Add Element to Start of Array
const addToStart = (arr, value) => [value, ...arr];

// 74) Remove Duplicates from Array
const removeDuplicates = (arr) => [...new Set(arr)];

// 75) Merge Two Arrays and Remove Duplicate Items
const mergeUnique = (a, b) => [...new Set([...a, ...b])];

// 76) Sort Array of Objects by Property
const sortByProp = (arr, prop, ascending = true) =>
  arr.slice().sort((x, y) => (ascending ? (x[prop] > y[prop]) - (x[prop] < y[prop]) : (y[prop] > x[prop]) - (y[prop] < x[prop])));

// 77) Create Two-Dimensional Array (matrix)
const createMatrix = (rows, cols, fill = 0) => Array.from({ length: rows }, () => Array(cols).fill(fill));

// 78) Pluck Property from Objects Array
const pluck = (arr, prop) => arr.map((o) => o?.[prop]);

// 79) Compare Elements of Two Arrays (shallow, order-sensitive)
const arraysEqual = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

// 80) Get Random Item from an Array
const randomArrayItem = (arr) => (arr.length ? arr[Math.floor(Math.random() * arr.length)] : undefined);

// 81) Intersection Between Two Arrays
const arrayIntersection = (a, b) => {
  const setB = new Set(b);
  return [...new Set(a)].filter((x) => setB.has(x));
};

// 82) Split Array into Chunks
const chunkArray = (arr, size) => {
  if (size <= 0) throw new Error("size must be > 0");
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
  return chunks;
};

// 83) Include a JS File in Another JS File
// Example (ES Modules): 
//  export const add = (a,b)=>a+b; // in math.js
// In another file: 
// import { add } from "./math.js";

// 84) Get File Extension
const getFileExtension = (filename) => {
  const idx = filename.lastIndexOf(".");
  return idx === -1 ? "" : filename.slice(idx + 1).toLowerCase();
};

// 85) Check if Variable is Undefined or Null
const isUndefinedOrNull = (v) => v === undefined || v === null;

// 86) Default Parameter Value
const greetWithDefault = (name = "Guest") => `Hello, ${name}!`;

// 87) Set Operations (union, intersection, difference)
const setOperations = (a, b) => {
  const A = new Set(a), B = new Set(b);
  const union = [...new Set([...A, ...B])];
  const intersection = [...A].filter((x) => B.has(x));
  const difference = [...A].filter((x) => !B.has(x));
  return { union, intersection, difference };
};

// 88) Random Number Between Two Numbers (inclusive)
const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// 89) Get Current URL (browser)
const getCurrentURL = () => (typeof window !== "undefined" ? window.location.href : "");

// 90) Validate Email Address (simple regex)
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// 91) Check if Variable is a Function
const isFunction = (v) => typeof v === "function";

// 92) Work With Constants
const PI_CONSTANT = 3.141592653589793; // example constant

// 93) Pass Parameter to setTimeout
const setTimeoutWithParams = (fn, delayMs, ...params) => setTimeout(() => fn(...params), delayMs);

// 94) Generate Range of Numbers and Characters
const range = (start, end) => {
  const out = [];
  const step = start <= end ? 1 : -1;
  for (let i = start; step > 0 ? i <= end : i >= end; i += step) out.push(i);
  return out;
};
const charRange = (startChar, endChar) => {
  const s = startChar.charCodeAt(0), e = endChar.charCodeAt(0);
  const out = [];
  const step = s <= e ? 1 : -1;
  for (let c = s; step > 0 ? c <= e : c >= e; c += step) out.push(String.fromCharCode(c));
  return out;
};

// 95) Function Overloading (by args inspection)
const combine = (...args) => {
  if (args.length === 2 && args.every((x) => typeof x === "number")) return args[0] + args[1];
  if (args.length === 2 && args.every((x) => typeof x === "string")) return args[0] + args[1];
  if (args.length === 1 && Array.isArray(args[0])) return args[0].join(",");
  return args.join(" ");
};

// 96) Implement a Stack
class Stack {
  #items = [];
  push(x) { this.#items.push(x); }
  pop() { return this.#items.pop(); }
  peek() { return this.#items[this.#items.length - 1]; }
  size() { return this.#items.length; }
  isEmpty() { return this.#items.length === 0; }
  clear() { this.#items.length = 0; }
}

// 97) Implement a Queue
class Queue {
  #items = [];
  enqueue(x) { this.#items.push(x); }
  dequeue() { return this.#items.shift(); }
  peek() { return this.#items[0]; }
  size() { return this.#items.length; }
  isEmpty() { return this.#items.length === 0; }
  clear() { this.#items.length = 0; }
}

// 98) Check if Number is Float or Integer
const numberType = (n) => (Number.isInteger(n) ? "integer" : "float");

// 99) Pass a Function as a Parameter
const callWithFunction = (fn, ...args) => (typeof fn === "function" ? fn(...args) : undefined);

// 100) Get Image Dimensions (browser DOM)
const getImageDimensions = (imgElement) => {
  if (!imgElement) return { width: 0, height: 0 };
  return { width: imgElement.naturalWidth || imgElement.width, height: imgElement.naturalHeight || imgElement.height };
};

// Export
export {
  isOddOrEven, largestOfThree, isPrime, primesInRange, factorialIter, multiplicationTable, fibonacciN,
  isArmstrong, armstrongInRange, simpleCalculator, sumNaturalNumbers, sameLastDigit, gcd, lcm, factorsOf,
  recursiveSumNatural, makeNumberGuesser, shuffleArray, fibonacciRecursive, factorialRec, decimalToBinary,
  asciiValue, isPalindrome, sortWords, replaceCharacters, reverseString, createObjects, countCharOccurrences,
  countVowelsConsonants, removeWhitespace, capitalizeFirst, countWords, toggleCase, titleCase, reverseSentenceWords,
  sortNumbersAsc, sortNumbersDesc, mergeAndSortArrays, removeFalsyValues, arrayMax, arrayMin, sumArray, productArray,
  randomAlphanumeric, startsWithSubstr, trimString, objectToJSONString, containsSubstring, areStringsEqual,
  encodeBase64, replaceAllInstances, lineBreaksToBr, getCurrentDateTime, isLeapYear, formatDateMMDDYYYY, getCurrentDate,
  compareDates, createCountdownTimer, removeItem, arrayContains, insertAtPosition, appendObject, isArray, emptyArray,
  addToStart, removeDuplicates, mergeUnique, sortByProp, createMatrix, pluck, arraysEqual, randomArrayItem,
  arrayIntersection, chunkArray, getFileExtension, isUndefinedOrNull, greetWithDefault, setOperations, randomBetween,
  getCurrentURL, isValidEmail, isFunction, PI_CONSTANT, setTimeoutWithParams, range, charRange, combine, Stack, Queue,
  numberType, callWithFunction, getImageDimensions
};
