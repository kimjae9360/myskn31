const fs = require('fs');
const path = require('path');
const dirs = ['intro_html', 'basic_css', 'layout_flexbox', 'js_dom', 'js_events', 'react_intro'];
dirs.forEach(d => {
  const p = path.join('src/app/curriculum/frontend-basics', d);
  if (!fs.existsSync(p)) fs.mkdirSync(p, {recursive: true});
  const content = `export default function Page() { return <div style={{padding: '2rem'}}><h1>준비 중인 페이지입니다</h1></div>; }`;
  fs.writeFileSync(path.join(p, 'page.tsx'), content);
});
