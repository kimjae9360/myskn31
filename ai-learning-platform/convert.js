const fs = require('fs');
const path = require('path');

function convertIpynbToMdx(inputFile, outputFile) {
  const content = fs.readFileSync(inputFile, 'utf-8');
  const notebook = JSON.parse(content);
  
  let mdx = `import { InteractiveEditor } from '@/components/interactive-editor';\n\n`;
  
  for (const cell of notebook.cells) {
    if (cell.cell_type === 'markdown') {
      mdx += cell.source.join('') + '\n\n';
    } else if (cell.cell_type === 'code') {
      const code = cell.source.join('');
      if (!code.trim()) continue;
      
      let outputText = '';
      if (cell.outputs) {
        for (const output of cell.outputs) {
          if (output.text) {
            outputText += Array.isArray(output.text) ? output.text.join('') : output.text;
          } else if (output.data && output.data['text/plain']) {
            outputText += Array.isArray(output.data['text/plain']) ? output.data['text/plain'].join('') : output.data['text/plain'];
          }
        }
      }
      
      // Escape backticks and $ for template literals
      const escapeStr = (str) => {
        return str.replace(/`/g, '\\`').replace(/\$/g, '\\$');
      };
      
      mdx += `<InteractiveEditor \n  referenceCode={\`${escapeStr(code)}\`}\n  expectedOutput={\`${escapeStr(outputText)}\`}\n  whyMessage=""\n/>\n\n`;
    }
  }
  
  fs.writeFileSync(outputFile, mdx);
  console.log('Converted', path.basename(inputFile));
}

const inputPath = 'C:/Document/SKN31/SKN31/08_NLP_/03_파이썬 정규표현식.ipynb';
const outputPath = 'C:/Document/SKN31/SKN31/ai-learning-platform/src/app/curriculum/nlp/03_regex/page.mdx';
convertIpynbToMdx(inputPath, outputPath);
