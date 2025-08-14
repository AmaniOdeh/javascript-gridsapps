function createPerson(initialName, initialAge) {
  let name = initialName;
  let age = initialAge;
  return {
    getName: () => name,
    getAge: () => age,
    setName: (n) => { name = n; },
    setAge: (a) => { age = a; },
  };
}

const p = createPerson("Rana", 20);
p.setAge(21);
console.log(p.getName(), p.getAge());