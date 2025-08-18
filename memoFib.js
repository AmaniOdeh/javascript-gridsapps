function createMemoFib() {
  const memo = { 0: 0, 1: 1 };
  function fib(n) {
    if (memo[n] !== undefined) return memo[n];
    memo[n] = fib(n - 1) + fib(n - 2);
    return memo[n];
  }
  return fib;
}

const fib = createMemoFib();
console.log(fib(40));