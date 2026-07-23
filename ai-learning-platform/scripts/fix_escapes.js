const fs = require('fs');

const files = [
  'src/components/lesson-player.tsx',
  'src/app/curriculum/python-basics/page.tsx',
  'src/app/curriculum/frontend-basics/page.tsx'
];

files.forEach(f => {
  let data = fs.readFileSync(f, 'utf8');
  // Replace \` with `
  data = data.replace(/\\`/g, '`');
  // Replace \$ with $
  data = data.replace(/\\\$/g, '$');
  fs.writeFileSync(f, data);
});
console.log('Fixed escaped chars');
