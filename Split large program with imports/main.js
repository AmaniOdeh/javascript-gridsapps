import { fetchItems } from './api.js';
import { formatItems } from './logic.js';
(async () => {
  const items = await fetchItems();
  console.log(formatItems(items));
})();