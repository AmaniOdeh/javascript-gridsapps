import { getUsers } from './data.js';
getUsers().then(users=>console.log(users)).catch(console.error);