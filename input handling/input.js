export function captureInput(selector) {
  const el = document.querySelector(selector);
  if (!el) throw new Error('Element not found');
  return {
    get value() { return el.value; },
    onChange(cb) { el.addEventListener('input', () => cb(el.value)); }
  };
}