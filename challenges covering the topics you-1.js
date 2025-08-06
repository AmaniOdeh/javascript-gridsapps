// 1. Hello World
console.log("Hello, World!");

// 2. Variables
var userName = "Amani";
let userAge = 25;
const isCurrentlyStudent = true;
console.log(userName, userAge, isCurrentlyStudent);

// 3. Detect Data Type
function detectDataType(input) {
  return typeof input;
}

// 4. Arithmetic Operations
function calculateOperations(num1, num2) {
  return {
    sum: num1 + num2,
    difference: num1 - num2,
    product: num1 * num2,
    quotient: num1 / num2
  };
}

// 5. Concatenate Strings
function joinStrings(string1, string2) {
  console.log(string1 + string2);
}

// 6. Boolean Comparison
function checkEquality(value1, value2) {
  return value1 === value2 && value1 !== null;
}

// 7. Null/Undefined Handling
function evaluateValueStatus(value) {
  if (value === null) return "The value is null";
  if (value === undefined) return "The value is undefined";
  return "The value is defined";
}

// 8. Object + Array Conversion
const userProfile = { fullName: "John Doe", age: 30, city: "New York" };
console.log(userProfile.fullName, userProfile.age, userProfile.city);
console.log(Object.entries(userProfile));

// 9. Double Values in Array
function doubleValuesInArray(numbersArray) {
  return numbersArray.map(number => number * 2);
}

// 10. Sort Array Ascending
function sortNumbersAscending(numbersArray) {
  return numbersArray.sort((a, b) => a - b);
}

// 11. If...Else Check
function classifyNumber(number) {
  if (number > 0) console.log("The number is positive");
  else if (number < 0) console.log("The number is negative");
  else console.log("The number is zero");
}

// 12. For Loop Even Numbers
for (let num = 1; num <= 20; num++) {
  if (num % 2 === 0) console.log(num);
}

// 13. While Loop
let counter = 1;
while (counter <= 10) {
  console.log(counter);
  counter++;
}

// 14. Switch for Day Name
function getDayOfWeek(dayNumber) {
  switch (dayNumber) {
     case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid day number";
  }
}

// 15. Anonymous Function
const immediateSum = (function(a, b) {
  return a + b;
})(7, 3);

// 16. Default Params
function addWithDefaults(x = 5, y = 10) {
  return x + y;
}

// 17. Uppercase Array
function convertStringsToUppercase(stringsArray) {
  return stringsArray.map(text => text.toUpperCase());
}

// 18. Object Method
const bookInfo = {
  title: "JavaScript Essentials",
  author: "Jane Doe",
  totalPages: 250,
  getDescription() {
    console.log(`${this.title} by ${this.author}, ${this.totalPages} pages.`);
  }
};
  


// 19. == vs ===
function compareWithOperators(numA, numB) {
  return numA == numB && numA === numB;
}

// 20. Sum of Array
function calculateArraySum(numbersArray) {
  return numbersArray.reduce((total, current) => total + current, 0);
}
