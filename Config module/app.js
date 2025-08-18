import { config } from './config.js';
async function fetchWithTimeout(resource) {
  const controller = new AbortController();
  const id = setTimeout(()=>controller.abort(), config.timeout);
  try {
    const res = await fetch(resource, { signal: controller.signal });
    return await res.json();
  } finally { clearTimeout(id); }
}