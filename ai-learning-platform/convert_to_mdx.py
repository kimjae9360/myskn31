import json
import os
import glob
import re

def convert_notebook_to_mdx(notebook_path, output_dir, title, filename):
    try:
        with open(notebook_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Strip git merge conflict markers and keep the HEAD part (or local part)
        content = re.sub(r'<<<<<<<.*?\n(.*?)\n?=======\n.*?\n>>>>>>>.*?\n', r'\1\n', content, flags=re.DOTALL)
        
        nb = json.loads(content)
    except json.JSONDecodeError as e:
        print(f"Skipping {notebook_path} due to JSONDecodeError: {e}")
        return

    mdx_content = f"""---
title: "{title}"
---

# 🐍 {title}

"""

    cells = nb.get('cells', [])
    
    current_markdown = []
    
    for idx, cell in enumerate(cells):
        cell_type = cell.get('cell_type')
        source = "".join(cell.get('source', []))
        
        if cell_type == 'markdown':
            current_markdown.append(source)
        
        elif cell_type == 'code':
            if not source.strip():
                continue
            
            # Flush markdown and code to a split view
            md_text = "\n\n".join(current_markdown).replace("{", "&#123;").replace("}", "&#125;")
            # To avoid breaking JSX, we also escape < and > in markdown sometimes, but it should be okay if valid MD.
            md_text = md_text.replace("<", "&lt;").replace(">", "&gt;")
            
            code_safe = source
            
            block = f"""
```python
{code_safe}
```
"""
            current_markdown.append(block)

    # If there's leftover markdown
    if current_markdown:
        md_text = "\n\n".join(current_markdown).replace("{", "&#123;").replace("}", "&#125;").replace("<", "&lt;").replace(">", "&gt;")
        mdx_content += f"\n\n{md_text}\n\n"

    # Add Quiz placeholder
    mdx_content += """
<hr />

## 🧩 실전 지식 점검 퀴즈

<QuizModule 
  questionBank={[
    {
      question: "이 장에서 배운 핵심 개념은 무엇인가요?",
      options: [
        "보기 1",
        "보기 2",
        "보기 3",
        "보기 4"
      ],
      correctAnswer: "보기 1",
      explanation: "정답에 대한 해설입니다."
    }
  ]}
  codingMissions={[
    {
      title: "핵심 코드 실습",
      description: "아래 코드의 빈칸(____)을 채워 올바른 결과가 출력되게 완성해보세요.",
      initialCode: "def greeting():\\n    ____(\\"Hello, World!\\")\\n\\ngreeting()",
      explanation: "파이썬에서 화면에 문자를 출력할 때는 print() 함수를 사용합니다."
    }
  ]}
/>
"""
    
    os.makedirs(output_dir, exist_ok=True)
    out_path = os.path.join(output_dir, filename)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(mdx_content)
    print(f"Created {out_path}")

input_dir = r"C:\Document\SKN31\SKN31\01_python"
output_dir = r"C:\Document\SKN31\SKN31\ai-learning-platform\src\app\curriculum\python-basics"

files = [
    ("01_개요.ipynb", "01_intro", "01_intro"),
    ("02_변수와 데이터타입.ipynb", "02_variables", "02_variables"),
    ("03_자료구조.ipynb", "03_data_structures", "03_data_structures"),
    ("04_제어문_컴프리헨션.ipynb", "04_control_flow", "04_control_flow"),
    ("05_함수.ipynb", "05_functions", "05_functions"),
    ("06_객체지향프로그래밍.ipynb", "06_oop", "06_oop"),
    ("07_패키지_모듈_import.ipynb", "07_modules", "07_modules"),
    ("08_예외처리 (Exception Handling).ipynb", "08_exceptions", "08_exceptions"),
    ("09_입출력.ipynb", "09_io", "09_io"),
]

for filename, folder, title in files:
    full_path = os.path.join(input_dir, filename)
    if os.path.exists(full_path):
        target_dir = os.path.join(output_dir, folder)
        os.makedirs(target_dir, exist_ok=True)
        convert_notebook_to_mdx(full_path, target_dir, filename.replace('.ipynb', ''), "page.mdx")
    else:
        print(f"Missing {full_path}")
