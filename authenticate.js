function authenticate(savedPassword) {
  return function check(input) {
    return input === savedPassword;
  };
}

const isAuth = authenticate("secret123");
console.log(isAuth("secret123")); // true