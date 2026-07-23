const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    if (fs.statSync(file).isDirectory()) {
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
  
  // Find the start of Quiz
  const quizRegex = /(## (?:🧩 )?(?:실전 )?지식 점검 퀴즈|## 📝 \d+\. 지식 점검 퀴즈)\n+<QuizModule[\s\S]*?<\/QuizModule>|(## (?:🧩 )?(?:실전 )?지식 점검 퀴즈|## 📝 \d+\. 지식 점검 퀴즈)\n+<QuizModule[\s\S]*?\/>/m;
  const match = content.match(quizRegex);
  
  if (match) {
    const quizText = match[0];
    
    // Check if Quiz is already at the very end
    const remainingText = content.substring(match.index + quizText.length).trim();
    if (remainingText.length > 0) {
      // Remove quiz from current position
      content = content.replace(quizText, '');
      // Append to the very end
      content = content.trim() + '\n\n' + quizText + '\n';
      fs.writeFileSync(file, content, 'utf8');
      updatedFiles++;
      console.log('Moved Quiz to bottom in:', file);
    }
  }
});

console.log('Total files where Quiz was moved:', updatedFiles);
