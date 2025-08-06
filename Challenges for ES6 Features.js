//  1. Replace var with let and const
const userName = "Alice";
const userAge = 25;
const isStudent = true;

//  2. Arrow Function to Calculate Sum
const calculateSum = (number1, number2) => number1 + number2;
console.log("Result:", calculateSum(5, 8)); // Result: 13

//  3. Arrow Function for String Concatenation
const mergeStrings = (string1, string2) => string1 + string2;
console.log("Merged String:", mergeStrings("Hello ", "World")); // Merged String: Hello World

//  4. Convert Callback to Arrow Function
const greetUser = (name) => {
  console.log("Hello, " + name);
};
greetUser("Amani"); // Hello, Amani

//  5. Use let and const in Loops
for (let i = 0; i < 5; i++) {
  console.log("Number:", i);
}

//  6. Class with Constructor
class Person {
  constructor(fullName, age) {
    this.fullName = fullName;
    this.age = age;
    console.log(`Name: ${this.fullName}, Age: ${this.age}`);
  }
}
const personOne = new Person("Lina Odeh", 21);

// 7. Inheritance: Vehicle & Car
class Vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }
  drive() {
    console.log(`${this.make} ${this.model} is driving`);
  }
}
class Car extends Vehicle {
  honk() {
    console.log("Honk!");
  }
}
const myCar = new Car("Hyundai", "Tucson");
myCar.drive();
myCar.honk();

//  8. Array Destructuring
const numbers = [10, 20, 30];
const [firstNumber, secondNumber] = numbers;
console.log("First number:", firstNumber);   // 10
console.log("Second number:", secondNumber); // 20

//  9. Object Destructuring
const user = {
  name: "Omar",
  age: 28,
  country: "Jordan"
};
const { name, age } = user;
console.log("Name:", name);
console.log("Age:", age);

//  10. Template Literals
const generateIntroduction = (name, age) => {
  return `My name is ${name} and I am ${age} years old.`;
};
console.log(generateIntroduction("Rana", 24));
