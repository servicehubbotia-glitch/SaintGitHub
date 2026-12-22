import { copyFileSync, lstatSync, mkdirSync } from 'node:fs';

const files = [
  'index.html', 'style.css', 'app.js', 'favicon.svg',
  'CONTRIBUTING.md', 'LICENSE', 'LICENSE-TEXTS.md', 'LICENSE-CODE.md',
];

const output = process.argv[2] || 'dist';
mkdirSync(output);
for (const name of files) {
  if (!lstatSync(name).isFile()) throw new Error('Expected regular file: ' + name);
  copyFileSync(name, output + '/' + name);
}
console.log('Public files:', files.length);
