function createPrivateStore(initialValue = 0) {
  let value = initialValue;
  return {
    getValue() { return value; },
    setValue(newValue) { value = newValue; },
  };
}

const score = createPrivateStore(10);
score.setValue(42);
console.log(score.getValue()); // 42