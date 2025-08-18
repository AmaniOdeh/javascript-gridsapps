export async function handleClick() {
  const { heavyWork } = await import('./heavy.js');
  console.log(heavyWork());
}