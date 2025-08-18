function createAdder(base) {
  return function add(x) {
    return base + x;
  };
}

const add10 = createAdder(10);
console.log(add10(5)); // 15