function createValueList() {
  const list = [];
  return function add(value) {
    list.push(value);
    return [...list]; 
  };
}

const addItem = createValueList();
console.log(addItem("A")); // ["A"]
console.log(addItem("B")); // ["A","B"]