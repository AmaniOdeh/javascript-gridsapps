function callCounter(fn) {
  let calls = 0;
  return function wrapped(...args) {
    calls += 1;
    wrapped.count = calls; 
    return fn.apply(this, args);
  };
}

const sayHi = callCounter(() => console.log("Hi"));
sayHi();
sayHi();
console.log(sayHi.count); // 2