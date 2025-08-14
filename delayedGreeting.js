function delayedGreeting(message, delayMs) {
  return function start() {
    setTimeout(() => console.log(message), delayMs);
  };
}

const greetLater = delayedGreeting("Hello after 1s", 1000);
greetLater();