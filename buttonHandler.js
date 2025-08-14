function buttonClickHandler() {
  let clicks = 0;
  return function onClick() {
    clicks += 1;
    return clicks;
  };
}


const handler = buttonClickHandler();
console.log(handler()); // 1
console.log(handler()); // 2