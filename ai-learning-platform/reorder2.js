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
  
  const quizIdx = content.indexOf('<QuizModule');
  if (quizIdx === -1) return;
  
  // Find the exact heading that precedes the Quiz
  // It could be '## 📝 4. 지식 점검 퀴즈' or '## 🧩 실전 지식 점검 퀴즈'
  let headingIdx = content.lastIndexOf('## ', quizIdx);
  if (headingIdx === -1) return;
  
  // Find where Quiz ends
  let quizEndIdx = content.indexOf('/>', quizIdx);
  let quizEndIdx2 = content.indexOf('</QuizModule>', quizIdx);
  if (quizEndIdx2 !== -1 && quizEndIdx2 > quizEndIdx) {
    quizEndIdx = quizEndIdx2 + '</QuizModule>'.length;
  } else {
    quizEndIdx = quizEndIdx + '/>'.length;
  }
  
  const quizBlock = content.substring(headingIdx, quizEndIdx);
  
  // Is there any content after QuizBlock?
  const remainingText = content.substring(quizEndIdx).trim();
  
  if (remainingText.length > 0 && (remainingText.includes('<SummaryBox') || remainingText.includes('<Glossary') || remainingText.includes('## 💡'))) {
    // Remove the quiz block
    let newContent = content.slice(0, headingIdx) + content.slice(quizEndIdx);
    // Append to end
    newContent = newContent.trim() + '\n\n---\n\n' + quizBlock + '\n';
    
    fs.writeFileSync(file, newContent, 'utf8');
    updatedFiles++;
    console.log('Moved in:', file);
  }
});

console.log('Total files where Quiz was moved:', updatedFiles);
