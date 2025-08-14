// helper.js
export function help() { return 'I was dynamically imported!'; }
// main.js
export async function onButtonClick() {
  const module = await import('./helper.js');
  console.log(module.help());
}
// onButtonClick(); //Call when needed