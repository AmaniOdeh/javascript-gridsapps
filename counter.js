function createCounter(start = 0) {
  let count = start;
  return function next() {
    count += 1;
    return count;
  };
}

// example
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2