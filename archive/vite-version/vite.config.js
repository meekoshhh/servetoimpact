import { pages, shell } from './build/shell.js';

export default { appType: 'mpa', plugins: [shell], build: { rolldownOptions: { input: pages } } };
