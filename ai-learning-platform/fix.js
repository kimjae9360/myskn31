const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('page.mdx')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('src/app/curriculum');

let updatedFiles = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  if (content.includes('## 📖 핵심 용어 사전\n\n') && !content.includes('<Glossary')) {
    content = content.replace('## 📖 핵심 용어 사전\n\n', '## 📖 핵심 용어 사전\n\n<Glossary');
    changed = true;
  }
  
  if (content.includes('## 🧩 실전 지식 점검 퀴즈\n\n') && !content.includes('<QuizModule')) {
    content = content.replace('## 🧩 실전 지식 점검 퀴즈\n\n', '## 🧩 실전 지식 점검 퀴즈\n\n<QuizModule');
    changed = true;
  }
  
  if (content.includes('## 🎯 핵심 요약\n\n') && !content.includes('<SummaryBox')) {
    content = content.replace('## 🎯 핵심 요약\n\n', '## 🎯 핵심 요약\n\n<SummaryBox');
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    updatedFiles++;
    console.log('Fixed:', file);
  }
});

console.log('Total files fixed:', updatedFiles);
