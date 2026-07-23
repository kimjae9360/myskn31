"use client";

import { LessonPlayer } from "@/components/lesson-player";

export default function HtmlIntroPage() {
  const steps = [
    {
      type: "theory",
      content: `
# 🌐 HTML이란 무엇일까요?
우리가 매일 보는 네이버, 구글 같은 웹사이트들은 어떻게 만들어질까요?
웹사이트의 뼈대를 만드는 가장 기본적인 언어가 바로 **HTML(HyperText Markup Language)**입니다!

마치 건물을 지을 때 철골 뼈대를 세우듯이, 웹사이트를 만들 때 텍스트, 이미지, 버튼 등의 요소를 배치하는 역할을 합니다.
      `,
    },
    {
      type: "quiz_choice",
      question: "HTML의 주된 역할은 무엇인가요?",
      options: [
        "웹사이트를 예쁘게 색칠하고 꾸미기 (CSS)",
        "웹사이트의 뼈대와 구조를 만들기",
        "웹사이트가 살아서 움직이게 만들기 (JavaScript)"
      ],
      answer: 1,
      explanation: "HTML은 웹사이트의 뼈대를 세우고 내용을 배치하는 마크업 언어입니다.",
    },
    {
      type: "theory",
      content: `
# 🏷️ 태그(Tag)의 마법
HTML은 **태그(Tag)**라는 녀석들로 이루어져 있습니다.
보통 \`<\` 와 \`>\` 기호로 감싸져 있죠.

대부분의 태그는 **열린 태그**와 **닫힌 태그**가 짝을 이룹니다.
\`\`\`html
<h1>이것은 가장 큰 제목입니다</h1>
<p>이것은 일반적인 문단(단락)입니다.</p>
\`\`\`
닫힌 태그에는 \`/\` (슬래시)가 붙는다는 점을 꼭 기억하세요!
      `,
    },
    {
      type: "quiz_choice",
      question: "다음 중 올바르게 작성된 HTML 단락(문단) 태그는 무엇인가요?",
      options: [
        "<p>안녕하세요<p>",
        "<p>안녕하세요</p>",
        "</p>안녕하세요<p>"
      ],
      answer: 1,
      explanation: "태그는 열린 태그 <p>로 시작해서 닫힌 태그 </p>로 끝납니다. 닫힌 태그에는 슬래시(/)가 포함됩니다.",
    },
    {
      type: "theory",
      content: `
# 💀 가장 기본적인 HTML 문서 구조
모든 HTML 문서는 아래와 같은 기본 뼈대를 가집니다.

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <!-- 웹사이트의 정보 (제목, 설정 등) 눈에 안 보임 -->
    <title>내 첫 웹사이트</title>
  </head>
  <body>
    <!-- 사용자가 실제로 보게 되는 모든 내용 -->
    <h1>환영합니다!</h1>
  </body>
</html>
\`\`\`
우리가 화면에서 보는 모든 것들은 \`<body>\` 와 \`</body>\` 사이에 들어갑니다!
      `,
    },
    {
      type: "quiz_choice",
      question: "웹 브라우저 화면에 실제로 보여지는 내용들은 어느 태그 사이에 작성해야 하나요?",
      options: [
        "<head> 와 </head>",
        "<title> 와 </title>",
        "<body> 와 </body>"
      ],
      answer: 2,
      explanation: "화면에 출력되는 모든 텍스트, 이미지 등은 body 태그 안에 작성해야 합니다.",
    }
  ];

  return <LessonPlayer lessonTitle="Unit 1: HTML 뼈대 만들기 - HTML 개요" steps={steps} />;
}